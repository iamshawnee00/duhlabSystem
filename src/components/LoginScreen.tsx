import { useState } from 'react';
import { Mail, Lock, LogIn, UserCircle, UserPlus } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface LoginScreenProps {
  onLogin: () => void;
  onShowSignUp?: () => void;
}

export function LoginScreen({ onLogin, onShowSignUp }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-cab37297/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      if (data.success) {
        // Store session data in localStorage
        localStorage.setItem('duhlab_session', JSON.stringify(data.session));
        localStorage.setItem('duhlab_user', JSON.stringify(data.user));
        onLogin();
      } else {
        throw new Error('Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestAccess = () => {
    // Guest access bypasses authentication for testing
    onLogin();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-app)' }}>
      {/* Left Side - Login Form */}
      <div style={{ 
        flex: '0 0 50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '64px',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          {/* Logo/Branding */}
          <div style={{ marginBottom: '48px' }}>
            <h1 style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: '32px',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '8px',
              letterSpacing: '-0.02em'
            }}>
              DUHLAB
            </h1>
            <p style={{ 
              color: 'var(--text-secondary)',
              fontSize: '16px',
              fontFamily: 'var(--font-body)'
            }}>
              Control Room Access
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              marginBottom: '24px',
              padding: '12px 16px',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--status-danger)',
              fontSize: '13px',
              fontFamily: 'var(--font-body)',
              fontWeight: '500'
            }}>
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '24px' }}>
              <label 
                htmlFor="email" 
                style={{ 
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: 'var(--text-secondary)',
                  marginBottom: '8px',
                  fontFamily: 'var(--font-body)'
                }}
              >
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail 
                  size={18} 
                  style={{ 
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                  }} 
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@duhlab.com"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 44px',
                    backgroundColor: 'var(--bg-input)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--border-focus)';
                    e.target.style.boxShadow = 'var(--shadow-glow)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border-subtle)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <label 
                htmlFor="password" 
                style={{ 
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: 'var(--text-secondary)',
                  marginBottom: '8px',
                  fontFamily: 'var(--font-body)'
                }}
              >
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock 
                  size={18} 
                  style={{ 
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                  }} 
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 44px',
                    backgroundColor: 'var(--bg-input)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-primary)',
                    fontSize: '14px',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--border-focus)';
                    e.target.style.boxShadow = 'var(--shadow-glow)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border-subtle)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '15px',
                fontWeight: '600',
                backgroundColor: isLoading ? 'var(--text-muted)' : 'var(--brand-blue)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontFamily: 'var(--font-heading)',
                transition: 'all 0.2s ease',
                opacity: isLoading ? 0.6 : 1
              }}
            >
              <LogIn size={18} />
              {isLoading ? 'Authenticating...' : 'Access Control Room'}
            </button>
          </form>

          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <a 
              href="#"
              style={{
                color: 'var(--brand-blue)',
                fontSize: '13px',
                fontFamily: 'var(--font-body)',
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--brand-blue)'}
            >
              Forgot your credentials?
            </a>
          </div>

          {/* Guest Access for Testing */}
          <div style={{ marginTop: '32px' }}>
            <div style={{
              width: '100%',
              height: '1px',
              backgroundColor: 'var(--border-subtle)',
              marginBottom: '32px'
            }} />
            
            <button
              type="button"
              onClick={handleGuestAccess}
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '15px',
                fontWeight: '600',
                backgroundColor: 'transparent',
                color: 'var(--brand-yellow)',
                border: '2px solid var(--brand-yellow)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontFamily: 'var(--font-heading)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(250, 204, 21, 0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <UserCircle size={18} />
              Guest Enter (MVP Testing)
            </button>

            <p style={{
              marginTop: '12px',
              fontSize: '11px',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
              textAlign: 'center'
            }}>
              Skip authentication for development testing
            </p>
          </div>

          {/* Sign Up Link */}
          {onShowSignUp && (
            <div style={{ marginTop: '24px', textAlign: 'center' }}>
              <a 
                href="#"
                style={{
                  color: 'var(--brand-blue)',
                  fontSize: '13px',
                  fontFamily: 'var(--font-body)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--brand-blue)'}
                onClick={onShowSignUp}
              >
                Don't have an account? Sign up
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Right Side - 3D Visualization */}
      <div style={{ 
        flex: '0 0 50%', 
        position: 'relative',
        background: 'linear-gradient(135deg, #020617 0%, #0F172A 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Abstract Island Visualization */}
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {/* Glowing Orb */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(59, 130, 246, 0) 70%)',
            borderRadius: '50%',
            animation: 'pulse 4s ease-in-out infinite'
          }} />
          
          {/* Hexagonal Grid Pattern */}
          <svg 
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '500px',
              height: '500px',
              opacity: 0.4
            }}
            viewBox="0 0 500 500"
          >
            {/* Center Hexagon */}
            <polygon 
              points="250,150 350,200 350,300 250,350 150,300 150,200" 
              fill="none" 
              stroke="var(--brand-blue)" 
              strokeWidth="2"
              style={{ animation: 'float 6s ease-in-out infinite' }}
            />
            {/* Surrounding Hexagons */}
            <polygon 
              points="150,50 250,100 250,200 150,250 50,200 50,100" 
              fill="none" 
              stroke="var(--brand-purple)" 
              strokeWidth="1.5"
              opacity="0.6"
            />
            <polygon 
              points="350,50 450,100 450,200 350,250 250,200 250,100" 
              fill="none" 
              stroke="var(--brand-purple)" 
              strokeWidth="1.5"
              opacity="0.6"
            />
            <polygon 
              points="150,250 250,300 250,400 150,450 50,400 50,300" 
              fill="none" 
              stroke="var(--brand-yellow)" 
              strokeWidth="1.5"
              opacity="0.5"
              style={{ animation: 'glow 3s ease-in-out infinite' }}
            />
            <polygon 
              points="350,250 450,300 450,400 350,450 250,400 250,300" 
              fill="none" 
              stroke="var(--chart-3)" 
              strokeWidth="1.5"
              opacity="0.5"
            />
          </svg>

          {/* Floating Data Points */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: i % 3 === 0 ? 'var(--brand-blue)' : i % 3 === 1 ? 'var(--brand-purple)' : 'var(--brand-yellow)',
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`,
                boxShadow: `0 0 10px currentColor`,
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite ${Math.random() * 2}s`,
                opacity: 0.7
              }}
            />
          ))}
        </div>

        {/* Branding Text */}
        <div style={{
          position: 'absolute',
          bottom: '48px',
          left: '48px',
          fontFamily: 'var(--font-heading)',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          letterSpacing: '2px',
          textTransform: 'uppercase'
        }}>
          The Island Awaits
        </div>

        <style>
          {`
            @keyframes pulse {
              0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
              50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.5; }
            }
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }
            @keyframes glow {
              0%, 100% { opacity: 0.3; }
              50% { opacity: 0.8; }
            }
          `}
        </style>
      </div>
    </div>
  );
}