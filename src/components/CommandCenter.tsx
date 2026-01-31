import { TrendingUp, Users, Coins, CheckCircle2, MapPin } from 'lucide-react';

export function CommandCenter() {
  const metrics = [
    { label: 'Active Missions', value: '24', change: '+12%', trend: 'up', icon: TrendingUp },
    { label: 'Citizen Reach', value: '48.2K', change: '+8.3%', trend: 'up', icon: Users },
    { label: 'Treasury Outflow', value: '2.4M', change: '-3.2%', trend: 'down', icon: Coins },
    { label: 'Data Integrity', value: '98%', change: '+2%', trend: 'up', icon: CheckCircle2 },
  ];

  const districts = [
    { name: 'Government', color: '#3B82F6', activity: 85, x: 250, y: 100 },
    { name: 'Retail', color: '#8B5CF6', activity: 72, x: 350, y: 150 },
    { name: 'FMCG', color: '#06B6D4', activity: 68, x: 400, y: 250 },
    { name: 'Banking', color: '#FACC15', activity: 91, x: 350, y: 350 },
    { name: 'Wellness', color: '#10B981', activity: 56, x: 250, y: 400 },
    { name: 'Education', color: '#F59E0B', activity: 63, x: 150, y: 350 },
    { name: 'Residential', color: '#EF4444', activity: 45, x: 100, y: 250 },
    { name: 'Transport', color: '#8B5CF6', activity: 78, x: 150, y: 150 },
    { name: 'Entertainment', color: '#06B6D4', activity: 82, x: 250, y: 250 },
  ];

  const recentActivity = [
    { mission: 'Coffee Preference Study', district: 'FMCG', responses: 342, status: 'live' },
    { mission: 'Banking App UX Survey', district: 'Banking', responses: 189, status: 'live' },
    { mission: 'Wellness Habits Tracker', district: 'Wellness', responses: 267, status: 'live' },
    { mission: 'Retail Shopping Behavior', district: 'Retail', responses: 521, status: 'completed' },
    { mission: 'Transport Satisfaction', district: 'Transport', responses: 156, status: 'paused' },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '28px',
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: '8px',
          letterSpacing: '-0.02em'
        }}>
          Command Center
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
          color: 'var(--text-secondary)'
        }}>
          Real-time intelligence across The Island
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid-container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '24px',
        marginBottom: '32px'
      }}>
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="card stat-card"
              style={{
                gridColumn: 'span 3',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '12px',
                padding: '24px',
                position: 'relative',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="stat-label" style={{
                  color: 'var(--text-secondary)',
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  fontWeight: '600',
                  fontFamily: 'var(--font-body)'
                }}>
                  {metric.label}
                </span>
                <Icon size={20} style={{ color: 'var(--brand-blue)', opacity: 0.6 }} />
              </div>
              
              <div className="stat-value" style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '36px',
                fontWeight: '700',
                color: 'var(--text-primary)',
                lineHeight: '1.1',
                marginBottom: '12px'
              }}>
                {metric.value}
              </div>
              
              <div className="stat-change" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: 'var(--font-body)',
                color: metric.trend === 'up' ? 'var(--status-success)' : 'var(--status-danger)'
              }}>
                <span>{metric.change}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>vs last week</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Island Map & Activity Feed */}
      <div className="grid-container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '24px'
      }}>
        {/* Island Map */}
        <div
          className="card"
          style={{
            gridColumn: 'span 8',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '12px',
            padding: '24px',
            position: 'relative'
          }}
        >
          <div className="card-header" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <h3 className="card-title" style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              margin: 0
            }}>
              The Island Activity Map
            </h3>
            <MapPin size={18} style={{ color: 'var(--brand-blue)' }} />
          </div>

          <div style={{ 
            position: 'relative', 
            width: '100%', 
            height: '500px',
            background: 'linear-gradient(135deg, rgba(2, 6, 23, 0.5) 0%, rgba(15, 23, 42, 0.8) 100%)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(59, 130, 246, 0.1)',
            overflow: 'hidden'
          }}>
            {/* SVG Map */}
            <svg width="100%" height="100%" viewBox="0 0 500 500" style={{ position: 'absolute', top: 0, left: 0 }}>
              {/* Grid Background */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(59, 130, 246, 0.05)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="500" height="500" fill="url(#grid)" />

              {/* Connection Lines */}
              {districts.map((district, i) => (
                <line
                  key={`line-${i}`}
                  x1={250}
                  y1={250}
                  x2={district.x}
                  y2={district.y}
                  stroke="rgba(59, 130, 246, 0.2)"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                />
              ))}

              {/* District Nodes */}
              {districts.map((district, i) => {
                const radius = 30 + (district.activity / 100) * 20;
                return (
                  <g key={`district-${i}`}>
                    {/* Glow Effect */}
                    <circle
                      cx={district.x}
                      cy={district.y}
                      r={radius + 10}
                      fill={district.color}
                      opacity="0.1"
                      style={{ animation: `pulse ${2 + Math.random()}s ease-in-out infinite` }}
                    />
                    {/* Main Circle */}
                    <circle
                      cx={district.x}
                      cy={district.y}
                      r={radius}
                      fill={district.color}
                      opacity="0.3"
                      stroke={district.color}
                      strokeWidth="2"
                    />
                    {/* Center Dot */}
                    <circle
                      cx={district.x}
                      cy={district.y}
                      r={8}
                      fill={district.color}
                      style={{ cursor: 'pointer' }}
                    />
                    {/* Label */}
                    <text
                      x={district.x}
                      y={district.y + radius + 20}
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="11"
                      fontFamily="var(--font-body)"
                      fontWeight="600"
                    >
                      {district.name}
                    </text>
                    {/* Activity % */}
                    <text
                      x={district.x}
                      y={district.y + radius + 35}
                      textAnchor="middle"
                      fill={district.color}
                      fontSize="10"
                      fontFamily="var(--font-body)"
                      fontWeight="700"
                    >
                      {district.activity}%
                    </text>
                  </g>
                );
              })}

              {/* Central Hub */}
              <circle
                cx="250"
                cy="250"
                r="40"
                fill="var(--brand-blue)"
                opacity="0.2"
                stroke="var(--brand-blue)"
                strokeWidth="3"
              />
              <circle
                cx="250"
                cy="250"
                r="15"
                fill="var(--brand-blue)"
              />
            </svg>

            {/* Legend */}
            <div style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              padding: '12px 16px',
              backgroundColor: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
                ACTIVITY LEVEL
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--status-danger)' }} />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>Low</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-yellow)' }} />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>Medium</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--status-success)' }} />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>High</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div
          className="card"
          style={{
            gridColumn: 'span 4',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '12px',
            padding: '24px'
          }}
        >
          <div className="card-header" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <h3 className="card-title" style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              margin: 0
            }}>
              Live Missions
            </h3>
            <div className="badge badge-blue" style={{
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '11px',
              fontWeight: '600',
              textTransform: 'uppercase',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              color: 'var(--brand-blue)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              fontFamily: 'var(--font-body)'
            }}>
              {recentActivity.filter(a => a.status === 'live').length} Active
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                style={{
                  padding: '16px',
                  backgroundColor: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue)';
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.5)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h4 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    margin: 0,
                    lineHeight: '1.4'
                  }}>
                    {activity.mission}
                  </h4>
                  <span
                    className={`badge badge-${activity.status === 'live' ? 'green' : activity.status === 'paused' ? 'yellow' : 'blue'}`}
                    style={{
                      padding: '3px 6px',
                      borderRadius: '3px',
                      fontSize: '10px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      fontFamily: 'var(--font-body)',
                      backgroundColor: activity.status === 'live' ? 'rgba(16, 185, 129, 0.1)' : activity.status === 'paused' ? 'rgba(250, 204, 21, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                      color: activity.status === 'live' ? 'var(--status-success)' : activity.status === 'paused' ? 'var(--brand-yellow)' : 'var(--brand-blue)',
                      border: `1px solid ${activity.status === 'live' ? 'rgba(16, 185, 129, 0.2)' : activity.status === 'paused' ? 'rgba(250, 204, 21, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {activity.status}
                  </span>
                </div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  marginBottom: '8px',
                  fontFamily: 'var(--font-body)'
                }}>
                  {activity.district}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'var(--brand-blue)',
                  fontFamily: 'var(--font-body)'
                }}>
                  <Users size={14} />
                  {activity.responses} responses
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
