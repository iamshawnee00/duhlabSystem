import { LayoutGrid, Target, Brain, Coins, Settings, Menu } from 'lucide-react';

type Screen = 'login' | 'dashboard' | 'missions' | 'intelligence' | 'treasury' | 'settings';

interface SidebarProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavItem {
  id: Screen;
  label: string;
  icon: React.ElementType;
}

export function Sidebar({ currentScreen, onNavigate, isCollapsed, onToggleCollapse }: SidebarProps) {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Command Center', icon: LayoutGrid },
    { id: 'missions', label: 'Mission Creator', icon: Target },
    { id: 'intelligence', label: 'Intelligence', icon: Brain },
    { id: 'treasury', label: 'Treasury', icon: Coins },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="sidebar" style={{
      width: isCollapsed ? '80px' : 'var(--nav-width)',
      backgroundColor: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-subtle)',
      position: 'fixed',
      height: '100vh',
      padding: isCollapsed ? '24px 12px' : '24px',
      overflowY: 'auto',
      overflowX: 'hidden',
      zIndex: 10,
      transition: 'all 0.3s ease'
    }}>
      {/* Logo with Toggle Button */}
      <div style={{ marginBottom: '48px', paddingBottom: '24px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <button
            onClick={onToggleCollapse}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              flexShrink: 0
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
              e.currentTarget.style.borderColor = 'var(--brand-blue)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.2)';
            }}
          >
            <Menu size={18} color="var(--brand-blue)" />
          </button>
        </div>
        
        {!isCollapsed && (
          <div style={{
            opacity: isCollapsed ? 0 : 1,
            transition: 'opacity 0.2s ease',
            overflow: 'hidden'
          }}>
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '24px',
              fontWeight: '700',
              color: 'var(--brand-blue)',
              margin: 0,
              letterSpacing: '1px'
            }}>
              DUHLAB
            </h1>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              color: 'var(--text-muted)',
              marginTop: '4px',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Control Room
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              title={isCollapsed ? item.label : undefined}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: isCollapsed ? 'center' : 'flex-start',
                gap: '12px',
                padding: isCollapsed ? '12px' : '12px 16px',
                marginBottom: '4px',
                backgroundColor: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                border: 'none',
                borderLeft: isActive ? '3px solid var(--brand-blue)' : '3px solid transparent',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--brand-blue)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
                fontSize: '14px',
                fontWeight: '600',
                textAlign: 'left',
                transition: 'all 0.2s ease',
                outline: 'none',
                whiteSpace: 'nowrap',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <Icon size={18} style={{ flexShrink: 0 }} />
              {!isCollapsed && (
                <span style={{
                  opacity: isCollapsed ? 0 : 1,
                  transition: 'opacity 0.2s ease'
                }}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Status Indicator */}
      {!isCollapsed && (
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '24px',
          right: '24px',
          padding: '12px',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          opacity: isCollapsed ? 0 : 1,
          transition: 'opacity 0.2s ease'
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--status-success)',
            boxShadow: '0 0 8px var(--status-success)',
            animation: 'pulse 2s ease-in-out infinite'
          }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            color: 'var(--status-success)',
            fontWeight: '600'
          }}>
            System Online
          </span>
        </div>
      )}
    </div>
  );
}