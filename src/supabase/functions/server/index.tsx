import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-cab37297/health", (c) => {
  return c.json({ status: "ok" });
});

// Sign up endpoint - creates user in Supabase Auth and clients table
app.post("/make-server-cab37297/signup", async (c) => {
  try {
    const { email, password, name, organization } = await c.req.json();

    if (!email || !password || !name || !organization) {
      return c.json({ error: "Missing required fields: email, password, name, organization" }, 400);
    }

    // Create Supabase client with service role key for admin operations
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, organization },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (authError) {
      console.error('Auth error during signup:', authError);
      return c.json({ error: `Failed to create user: ${authError.message}` }, 400);
    }

    // Create entry in clients table (Gatekeeper system)
    const { error: clientError } = await supabase
      .from('clients')
      .insert([{
        id: authData.user.id,
        email,
        name,
        organization,
        created_at: new Date().toISOString()
      }]);

    if (clientError) {
      console.error('Client table error during signup:', clientError);
      // If client table insertion fails, delete the auth user to maintain consistency
      await supabase.auth.admin.deleteUser(authData.user.id);
      return c.json({ error: `Failed to create client record: ${clientError.message}` }, 400);
    }

    return c.json({ 
      success: true,
      user: {
        id: authData.user.id,
        email: authData.user.email,
        name,
        organization
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    return c.json({ error: `Signup failed: ${error.message}` }, 500);
  }
});

// Login endpoint - verifies user exists in clients table (Gatekeeper)
app.post("/make-server-cab37297/login", async (c) => {
  try {
    const { email, password } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: "Missing email or password" }, 400);
    }

    // Create Supabase client with anon key for regular auth
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    );

    // Sign in with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      console.error('Authentication error during login:', authError);
      return c.json({ error: `Authentication failed: ${authError.message}` }, 401);
    }

    if (!authData.session || !authData.user) {
      console.error('No session created during login for user:', email);
      return c.json({ error: "Authentication failed: No session created" }, 401);
    }

    // Gatekeeper: Verify user exists in clients table
    const { data: clientData, error: clientError } = await supabase
      .from('clients')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (clientError || !clientData) {
      console.error('Gatekeeper check failed - user not in clients table:', authData.user.id);
      return c.json({ error: "Access denied: User not authorized" }, 403);
    }

    return c.json({ 
      success: true,
      session: {
        access_token: authData.session.access_token,
        refresh_token: authData.session.refresh_token,
        expires_at: authData.session.expires_at
      },
      user: {
        id: authData.user.id,
        email: authData.user.email,
        name: clientData.name,
        organization: clientData.organization
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return c.json({ error: `Login failed: ${error.message}` }, 500);
  }
});

Deno.serve(app.fetch);