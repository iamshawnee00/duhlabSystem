import { Download, TrendingUp, AlertCircle, Users, Clock } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function DCAIntelligence() {
  // Archetype Radar Data
  const archetypeData = [
    { archetype: 'Mavericks', value: 80, fullMark: 100 },
    { archetype: 'Squirrels', value: 45, fullMark: 100 },
    { archetype: 'Tycoons', value: 62, fullMark: 100 },
    { archetype: 'Socialites', value: 38, fullMark: 100 },
    { archetype: 'Adventurers', value: 71, fullMark: 100 },
    { archetype: 'Homebodies', value: 29, fullMark: 100 },
  ];

  // Behavioral Breakdown Data
  const behaviorData = [
    { question: 'Prefer Morning Coffee', Mavericks: 85, Squirrels: 62, Tycoons: 91, Others: 54 },
    { question: 'Buy Premium Brands', Mavericks: 45, Squirrels: 78, Tycoons: 92, Others: 38 },
    { question: 'Try New Flavors', Mavericks: 92, Squirrels: 34, Tycoons: 67, Others: 71 },
  ];

  // Response Feed Data
  const responses = [
    { time: '2m ago', userId: 'USR-8472', character: 'Maverick', answer: 'Strongly Agree', score: 5 },
    { time: '5m ago', userId: 'USR-3291', character: 'Tycoon', answer: 'Agree', score: 4 },
    { time: '8m ago', userId: 'USR-5619', character: 'Squirrel', answer: 'Neutral', score: 3 },
    { time: '12m ago', userId: 'USR-7284', character: 'Maverick', answer: 'Strongly Agree', score: 5 },
    { time: '15m ago', userId: 'USR-9103', character: 'Adventurer', answer: 'Agree', score: 4 },
    { time: '18m ago', userId: 'USR-2847', character: 'Homebody', answer: 'Disagree', score: 2 },
    { time: '22m ago', userId: 'USR-6521', character: 'Tycoon', answer: 'Strongly Agree', score: 5 },
    { time: '25m ago', userId: 'USR-1938', character: 'Socialite', answer: 'Neutral', score: 3 },
  ];

  const insights = [
    { 
      title: 'High Maverick Engagement', 
      description: 'Mavericks are 3.2x more likely to try new coffee flavors',
      impact: 'high',
      icon: TrendingUp
    },
    { 
      title: 'Premium Brand Preference', 
      description: 'Tycoons show 92% preference for premium coffee brands',
      impact: 'medium',
      icon: AlertCircle
    },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '32px' 
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '28px',
              fontWeight: '700',
              color: 'var(--text-primary)',
              margin: 0,
              letterSpacing: '-0.02em'
            }}>
              Coffee Preference Study
            </h1>
            <span
              className="badge"
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                color: 'var(--brand-purple)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                fontFamily: 'var(--font-body)'
              }}
            >
              FMCG Sector
            </span>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--text-secondary)',
            margin: 0
          }}>
            Real-time DCA Intelligence Report • 342 Total Responses
          </p>
        </div>
        
        <button
          className="btn btn-primary"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-heading)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            backgroundColor: 'var(--brand-blue)',
            color: 'white',
            border: 'none',
            transition: 'all 0.2s ease'
          }}
        >
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Top Row: Archetype Radar + Insights */}
      <div className="grid-container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '24px',
        marginBottom: '24px'
      }}>
        {/* Archetype Radar */}
        <div
          className="card"
          style={{
            gridColumn: 'span 7',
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
              Archetype Distribution
            </h3>
            <Users size={18} style={{ color: 'var(--brand-blue)' }} />
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={archetypeData}>
              <PolarGrid stroke="var(--border-subtle)" />
              <PolarAngleAxis 
                dataKey="archetype" 
                tick={{ 
                  fill: 'var(--text-secondary)', 
                  fontFamily: 'var(--font-body)',
                  fontSize: 12,
                  fontWeight: 600
                }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]} 
                tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              />
              <Radar 
                name="Response Rate" 
                dataKey="value" 
                stroke="var(--brand-blue)" 
                fill="var(--brand-blue)" 
                fillOpacity={0.3}
                strokeWidth={3}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px'
                }}
                labelStyle={{ color: 'var(--text-primary)', fontWeight: 600 }}
              />
            </RadarChart>
          </ResponsiveContainer>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '32px',
            marginTop: '16px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-subtle)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '24px',
                fontWeight: '700',
                color: 'var(--brand-blue)',
                fontFamily: 'var(--font-heading)',
                marginBottom: '4px'
              }}>
                80%
              </div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontFamily: 'var(--font-body)'
              }}>
                Mavericks (Top)
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '24px',
                fontWeight: '700',
                color: 'var(--brand-purple)',
                fontFamily: 'var(--font-heading)',
                marginBottom: '4px'
              }}>
                71%
              </div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontFamily: 'var(--font-body)'
              }}>
                Adventurers
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '24px',
                fontWeight: '700',
                color: 'var(--chart-3)',
                fontFamily: 'var(--font-heading)',
                marginBottom: '4px'
              }}>
                62%
              </div>
              <div style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontFamily: 'var(--font-body)'
              }}>
                Tycoons
              </div>
            </div>
          </div>
        </div>

        {/* Insights Cards */}
        <div style={{
          gridColumn: 'span 5',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <div
                key={index}
                className="card"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '20px',
                  borderLeft: `4px solid ${insight.impact === 'high' ? 'var(--brand-yellow)' : 'var(--brand-blue)'}`
                }}
              >
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: insight.impact === 'high' ? 'rgba(250, 204, 21, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Icon size={20} style={{ color: insight.impact === 'high' ? 'var(--brand-yellow)' : 'var(--brand-blue)' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '15px',
                      fontWeight: '600',
                      color: 'var(--text-primary)',
                      marginBottom: '6px',
                      margin: 0
                    }}>
                      {insight.title}
                    </h4>
                    <p style={{
                      fontSize: '13px',
                      color: 'var(--text-secondary)',
                      lineHeight: '1.5',
                      fontFamily: 'var(--font-body)',
                      margin: 0,
                      marginTop: '6px'
                    }}>
                      {insight.description}
                    </p>
                    <div style={{
                      marginTop: '12px',
                      fontSize: '11px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      color: insight.impact === 'high' ? 'var(--brand-yellow)' : 'var(--brand-blue)',
                      letterSpacing: '1px',
                      fontFamily: 'var(--font-body)'
                    }}>
                      {insight.impact} Impact
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quick Stats */}
          <div
            className="card"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '20px',
              flex: 1
            }}
          >
            <h4 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '16px',
              margin: 0,
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Quick Stats
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                  Avg. Completion Time
                </span>
                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                  2m 14s
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                  Completion Rate
                </span>
                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--status-success)', fontFamily: 'var(--font-heading)' }}>
                  94.2%
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                  Satisfaction Score
                </span>
                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--brand-yellow)', fontFamily: 'var(--font-heading)' }}>
                  4.7/5
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Behavioral Breakdown Chart */}
      <div
        className="card"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '24px'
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
            Behavioral Breakdown by Archetype
          </h3>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={behaviorData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis 
              dataKey="question" 
              tick={{ 
                fill: 'var(--text-secondary)', 
                fontFamily: 'var(--font-body)',
                fontSize: 11
              }}
            />
            <YAxis 
              tick={{ 
                fill: 'var(--text-muted)', 
                fontFamily: 'var(--font-body)',
                fontSize: 11
              }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'var(--font-body)',
                fontSize: '12px'
              }}
              cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
            />
            <Bar dataKey="Mavericks" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Squirrels" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Tycoons" fill="var(--brand-yellow)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Others" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          marginTop: '20px',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-subtle)'
        }}>
          {[
            { label: 'Mavericks', color: 'var(--chart-1)' },
            { label: 'Squirrels', color: 'var(--chart-2)' },
            { label: 'Tycoons', color: 'var(--brand-yellow)' },
            { label: 'Others', color: 'var(--chart-3)' }
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '3px',
                backgroundColor: item.color
              }} />
              <span style={{
                fontSize: '12px',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)',
                fontWeight: '600'
              }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Response Feed Table */}
      <div
        className="card"
        style={{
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
          marginBottom: '20px'
        }}>
          <div>
            <h3 className="card-title" style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              margin: 0,
              marginBottom: '4px'
            }}>
              Live Response Feed
            </h3>
            <p style={{
              fontSize: '12px',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
              margin: 0
            }}>
              Real-time incoming answers
            </p>
          </div>
          <Clock size={18} style={{ color: 'var(--brand-blue)' }} />
        </div>

        <div className="table-container" style={{ width: '100%', overflowX: 'auto' }}>
          <table className="data-table" style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px'
          }}>
            <thead>
              <tr>
                <th style={{
                  textAlign: 'left',
                  color: 'var(--text-secondary)',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  fontSize: '11px',
                  letterSpacing: '1px',
                  fontFamily: 'var(--font-body)'
                }}>
                  TIME
                </th>
                <th style={{
                  textAlign: 'left',
                  color: 'var(--text-secondary)',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  fontSize: '11px',
                  letterSpacing: '1px',
                  fontFamily: 'var(--font-body)'
                }}>
                  USER ID
                </th>
                <th style={{
                  textAlign: 'left',
                  color: 'var(--text-secondary)',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  fontSize: '11px',
                  letterSpacing: '1px',
                  fontFamily: 'var(--font-body)'
                }}>
                  CHARACTER
                </th>
                <th style={{
                  textAlign: 'left',
                  color: 'var(--text-secondary)',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  fontSize: '11px',
                  letterSpacing: '1px',
                  fontFamily: 'var(--font-body)'
                }}>
                  ANSWER
                </th>
                <th style={{
                  textAlign: 'right',
                  color: 'var(--text-secondary)',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  fontSize: '11px',
                  letterSpacing: '1px',
                  fontFamily: 'var(--font-body)'
                }}>
                  SCORE
                </th>
              </tr>
            </thead>
            <tbody>
              {responses.map((response, index) => (
                <tr 
                  key={index}
                  style={{ transition: 'background-color 0.2s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <td style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px'
                  }}>
                    {response.time}
                  </td>
                  <td style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: '600',
                    fontSize: '13px',
                    fontVariantNumeric: 'tabular-nums'
                  }}>
                    {response.userId}
                  </td>
                  <td style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
                  }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '600',
                      backgroundColor: response.character === 'Maverick' ? 'rgba(59, 130, 246, 0.1)' :
                                      response.character === 'Tycoon' ? 'rgba(250, 204, 21, 0.1)' :
                                      response.character === 'Squirrel' ? 'rgba(139, 92, 246, 0.1)' :
                                      'rgba(6, 182, 212, 0.1)',
                      color: response.character === 'Maverick' ? 'var(--brand-blue)' :
                             response.character === 'Tycoon' ? 'var(--brand-yellow)' :
                             response.character === 'Squirrel' ? 'var(--brand-purple)' :
                             'var(--chart-3)',
                      border: `1px solid ${response.character === 'Maverick' ? 'rgba(59, 130, 246, 0.2)' :
                                          response.character === 'Tycoon' ? 'rgba(250, 204, 21, 0.2)' :
                                          response.character === 'Squirrel' ? 'rgba(139, 92, 246, 0.2)' :
                                          'rgba(6, 182, 212, 0.2)'}`,
                      fontFamily: 'var(--font-body)'
                    }}>
                      {response.character}
                    </span>
                  </td>
                  <td style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px'
                  }}>
                    {response.answer}
                  </td>
                  <td style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    color: response.score >= 4 ? 'var(--status-success)' : response.score <= 2 ? 'var(--status-danger)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: '700',
                    fontSize: '14px',
                    textAlign: 'right',
                    fontVariantNumeric: 'tabular-nums'
                  }}>
                    {response.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
