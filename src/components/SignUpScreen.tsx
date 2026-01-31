import { useState } from 'react';
import { Mail, Lock, User, Building2, UserPlus, ArrowLeft } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface SignUpScreenProps {
  onSignUp: () => void;
  onShowLogin: () => void;
}

export function SignUpScreen({ onSignUp, onShowLogin }: SignUpScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [organization, setOrganization] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-cab37297/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ email, password, name, organization })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Signup failed');
      }

      if (data.success) {
        setSuccess(true);
        // Automatically redirect to login after 2 seconds
        setTimeout(() => {
          onShowLogin();
        }, 2000);
      } else {
        throw new Error('Signup failed');
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred during signup');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-app)' }}>
      {/* Left Side - Sign Up Form */}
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
              Create Your Account
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div style={{
              marginBottom: '24px',
              padding: '12px 16px',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--status-success)',
              fontSize: '13px',
              fontFamily: 'var(--font-body)',
              fontWeight: '500'
            }}>
              Account created successfully! Redirecting to login...
            </div>
          )}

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

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label 
                htmlFor="name" 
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
                Full Name
              </label>
              <div style={{ position: 'relative' }}>
                <User 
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
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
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

            <div style={{ marginBottom: '20px' }}>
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

            <div style={{ marginBottom: '20px' }}>
              <label 
                htmlFor="organization" 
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
                Organization
              </label>
              <div style={{ position: 'relative' }}>
                <Building2 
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
                  id="organization"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Your Company"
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

            <div style={{ marginBottom: '20px' }}>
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
                  minLength={8}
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
                htmlFor="confirmPassword" 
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
                Confirm Password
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
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={8}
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
              disabled={isLoading || success}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '15px',
                fontWeight: '600',
                backgroundColor: (isLoading || success) ? 'var(--text-muted)' : 'var(--brand-blue)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: (isLoading || success) ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontFamily: 'var(--font-heading)',
                transition: 'all 0.2s ease',
                opacity: (isLoading || success) ? 0.6 : 1
              }}
            >
              <UserPlus size={18} />
              {isLoading ? 'Creating Account...' : success ? 'Account Created!' : 'Create Account'}
            </button>
          </form>

          {/* Back to Login Link */}
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onShowLogin();
              }}
              style={{
                color: 'var(--brand-blue)',
                fontSize: '13px',
                fontFamily: 'var(--font-body)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--brand-blue)'}
            >
              <ArrowLeft size={14} />
              Back to Login
            </a>
          </div>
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
          Join The Island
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