import { useState, useRef } from 'react';
import { Plus, Sliders, ListChecks, Type, Image, Save, Play, X, Edit2, Trash2, Workflow, List, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface QuestionNode {
  id: string;
  type: 'rating' | 'multiple' | 'text' | 'cards';
  title: string;
  x: number;
  y: number;
  parentId: string | null;
  children: string[];
  conditionalLogic?: {
    condition: string; // e.g., "Option A", "Rating > 3"
    targetId: string; // Which question to go to
  }[];
  // Question-specific data
  options?: string[]; // For multiple choice and card select
  ratingConfig?: {
    min: number;
    max: number;
    minLabel?: string;
    maxLabel?: string;
  };
  textConfig?: {
    placeholder?: string;
    maxLength?: number;
  };
}

type ViewMode = 'flow' | 'outline';

export function MissionCreator() {
  const [nodes, setNodes] = useState<QuestionNode[]>([
    { 
      id: '1', 
      type: 'rating', 
      title: 'How satisfied are you?', 
      x: 100, 
      y: 100, 
      parentId: null, 
      children: ['2'],
      ratingConfig: { min: 1, max: 5, minLabel: 'Not Satisfied', maxLabel: 'Very Satisfied' }
    },
    { 
      id: '2', 
      type: 'multiple', 
      title: 'Select your preferences', 
      x: 300, 
      y: 100, 
      parentId: '1', 
      children: ['3'],
      options: ['Option A', 'Option B', 'Option C']
    },
    { 
      id: '3', 
      type: 'cards', 
      title: 'Choose your favorite', 
      x: 200, 
      y: 250, 
      parentId: '2', 
      children: [],
      options: ['Card 1', 'Card 2', 'Card 3']
    },
  ]);

  const [missionName, setMissionName] = useState('Coffee Preference Study');
  const [selectedDistrict, setSelectedDistrict] = useState('FMCG');
  const [coinReward, setCoinReward] = useState('500');
  
  // View mode
  const [viewMode, setViewMode] = useState<ViewMode>('flow');
  
  // Canvas zoom/pan for flow mode
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Interaction states
  const [draggedNode, setDraggedNode] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [showAddMenu, setShowAddMenu] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const districts = [
    'Government', 'Retail', 'FMCG', 'Banking', 'Wellness', 
    'Education', 'Residential', 'Transport', 'Entertainment'
  ];

  const questionTypes = [
    { type: 'rating', label: 'Rating Slider', icon: Sliders, color: '#3B82F6' },
    { type: 'multiple', label: 'Multiple Choice', icon: ListChecks, color: '#8B5CF6' },
    { type: 'text', label: 'Open Text', icon: Type, color: '#06B6D4' },
    { type: 'cards', label: 'Card Select', icon: Image, color: '#FACC15' },
  ];

  const addNode = (type: string, parentId: string | null = null) => {
    const parent = parentId ? nodes.find(n => n.id === parentId) : null;
    const newNode: QuestionNode = {
      id: Date.now().toString(),
      type: type as QuestionNode['type'],
      title: `New ${type} question`,
      x: parent ? parent.x + 50 : 150 + Math.random() * 150,
      y: parent ? parent.y + 120 : 150 + Math.random() * 150,
      parentId: parentId,
      children: [],
      // Initialize with default configurations
      ...(type === 'multiple' || type === 'cards' ? { options: ['Option 1', 'Option 2'] } : {}),
      ...(type === 'rating' ? { ratingConfig: { min: 1, max: 5, minLabel: 'Low', maxLabel: 'High' } } : {}),
      ...(type === 'text' ? { textConfig: { placeholder: 'Type your answer...', maxLength: 500 } } : {}),
    };
    
    // Update parent's children array
    if (parentId) {
      setNodes(nodes.map(n => 
        n.id === parentId 
          ? { ...n, children: [...n.children, newNode.id] }
          : n
      ).concat(newNode));
    } else {
      setNodes([...nodes, newNode]);
    }
    
    setSelectedNode(newNode.id);
    setShowAddMenu(null);
  };

  // Functions to manage question options
  const addOption = (nodeId: string) => {
    setNodes(nodes.map(node => {
      if (node.id === nodeId && (node.type === 'multiple' || node.type === 'cards')) {
        const currentOptions = node.options || [];
        return { ...node, options: [...currentOptions, `Option ${currentOptions.length + 1}`] };
      }
      return node;
    }));
  };

  const updateOption = (nodeId: string, optionIndex: number, newValue: string) => {
    setNodes(nodes.map(node => {
      if (node.id === nodeId && node.options) {
        const updatedOptions = [...node.options];
        updatedOptions[optionIndex] = newValue;
        return { ...node, options: updatedOptions };
      }
      return node;
    }));
  };

  const deleteOption = (nodeId: string, optionIndex: number) => {
    setNodes(nodes.map(node => {
      if (node.id === nodeId && node.options) {
        return { ...node, options: node.options.filter((_, i) => i !== optionIndex) };
      }
      return node;
    }));
  };

  const updateRatingConfig = (nodeId: string, config: Partial<QuestionNode['ratingConfig']>) => {
    setNodes(nodes.map(node => {
      if (node.id === nodeId && node.type === 'rating') {
        return { ...node, ratingConfig: { ...node.ratingConfig, ...config } as any };
      }
      return node;
    }));
  };

  const updateTextConfig = (nodeId: string, config: Partial<QuestionNode['textConfig']>) => {
    setNodes(nodes.map(node => {
      if (node.id === nodeId && node.type === 'text') {
        return { ...node, textConfig: { ...node.textConfig, ...config } as any };
      }
      return node;
    }));
  };

  const deleteNode = (nodeId: string) => {
    const nodeToDelete = nodes.find(n => n.id === nodeId);
    if (!nodeToDelete) return;
    
    // Remove from parent's children
    if (nodeToDelete.parentId) {
      setNodes(nodes.map(n => 
        n.id === nodeToDelete.parentId
          ? { ...n, children: n.children.filter(id => id !== nodeId) }
          : n
      ).filter(n => n.id !== nodeId));
    } else {
      setNodes(nodes.filter(n => n.id !== nodeId));
    }
    
    if (selectedNode === nodeId) setSelectedNode(null);
  };

  const startDrag = (nodeId: string, e: React.MouseEvent) => {
    e.preventDefault();
    const node = nodes.find(n => n.id === nodeId);
    if (!node || !canvasRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    setDraggedNode(nodeId);
    setSelectedNode(nodeId);
    setDragOffset({
      x: e.clientX - canvasRect.left - node.x,
      y: e.clientY - canvasRect.top - node.y,
    });
  };

  const onDrag = (e: React.MouseEvent) => {
    if (!draggedNode || !canvasRef.current) return;
    
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const newX = e.clientX - canvasRect.left - dragOffset.x;
    const newY = e.clientY - canvasRect.top - dragOffset.y;

    setNodes(nodes.map(node => 
      node.id === draggedNode 
        ? { ...node, x: Math.max(0, Math.min(newX, canvasRect.width - 200)), y: Math.max(0, Math.min(newY, canvasRect.height - 100)) }
        : node
    ));
  };

  const stopDrag = () => {
    setDraggedNode(null);
  };

  const startEditing = (nodeId: string, currentTitle: string) => {
    setEditingNode(nodeId);
    setEditingTitle(currentTitle);
  };

  const saveEdit = (nodeId: string) => {
    setNodes(nodes.map(node => 
      node.id === nodeId ? { ...node, title: editingTitle } : node
    ));
    setEditingNode(null);
  };

  const cancelEdit = () => {
    setEditingNode(null);
    setEditingTitle('');
  };

  const startPan = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!canvasRef.current) return;
    const canvasRect = canvasRef.current.getBoundingClientRect();
    setIsPanning(true);
    setPanStart({
      x: e.clientX - canvasRect.left - panOffset.x,
      y: e.clientY - canvasRect.top - panOffset.y,
    });
  };

  const onPan = (e: React.MouseEvent) => {
    if (!isPanning || !canvasRef.current) return;
    
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const newX = e.clientX - canvasRect.left - panStart.x;
    const newY = e.clientY - canvasRect.top - panStart.y;

    setPanOffset({
      x: Math.max(-canvasRect.width * (zoom - 1), Math.min(0, newX)),
      y: Math.max(-canvasRect.height * (zoom - 1), Math.min(0, newY)),
    });
  };

  const stopPan = () => {
    setIsPanning(false);
  };

  const zoomIn = () => {
    setZoom(Math.min(2, zoom + 0.1));
  };

  const zoomOut = () => {
    setZoom(Math.max(0.5, zoom - 0.1));
  };

  const resetView = () => {
    setZoom(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '32px' 
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '28px',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '8px',
            letterSpacing: '-0.02em'
          }}>
            Mission Creator
          </h1>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--text-secondary)'
          }}>
            Design your survey mission with visual logic
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="btn btn-ghost"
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
              backgroundColor: 'transparent',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
              transition: 'all 0.2s ease'
            }}
          >
            <Save size={18} />
            Save Draft
          </button>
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
            <Play size={18} />
            Launch Mission
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 200px)' }}>
        {/* Left Sidebar - Toolbox */}
        <div style={{ 
          width: '300px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {/* Mission Settings */}
          <div
            className="card"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '20px'
            }}
          >
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '16px',
              margin: 0
            }}>
              Mission Settings
            </h3>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '11px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                fontFamily: 'var(--font-body)'
              }}>
                Mission Name
              </label>
              <input
                type="text"
                value={missionName}
                onChange={(e) => setMissionName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '11px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                fontFamily: 'var(--font-body)'
              }}>
                Target District
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {districts.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '11px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                fontFamily: 'var(--font-body)'
              }}>
                Coin Reward
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  value={coinReward}
                  onChange={(e) => setCoinReward(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    backgroundColor: 'var(--bg-input)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--brand-yellow)',
                    fontSize: '14px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: '600',
                    outline: 'none'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                  fontSize: '12px',
                  fontFamily: 'var(--font-body)'
                }}>
                  coins
                </span>
              </div>
            </div>
          </div>

          {/* Question Types */}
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
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '16px',
              margin: 0
            }}>
              Question Types
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {questionTypes.map((qt) => {
                const Icon = qt.icon;
                return (
                  <button
                    key={qt.type}
                    onClick={() => addNode(qt.type)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '14px',
                      backgroundColor: 'rgba(15, 23, 42, 0.5)',
                      border: `1px solid ${qt.color}33`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                      outline: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${qt.color}15`;
                      e.currentTarget.style.borderColor = qt.color;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.5)';
                      e.currentTarget.style.borderColor = `${qt.color}33`;
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: `${qt.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={18} style={{ color: qt.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        marginBottom: '2px'
                      }}>
                        {qt.label}
                      </div>
                      <div style={{
                        fontSize: '11px',
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-body)'
                      }}>
                        Click to add
                      </div>
                    </div>
                    <Plus size={16} style={{ color: qt.color }} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Canvas */}
        <div
          className="card"
          style={{
            flex: 1,
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '12px',
            padding: '24px',
            position: isFullscreen ? 'fixed' : 'relative',
            top: isFullscreen ? 0 : 'auto',
            left: isFullscreen ? 0 : 'auto',
            right: isFullscreen ? 0 : 'auto',
            bottom: isFullscreen ? 0 : 'auto',
            width: isFullscreen ? '100vw' : 'auto',
            height: isFullscreen ? '100vh' : 'auto',
            zIndex: isFullscreen ? 9999 : 'auto',
            overflow: 'hidden',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{
            position: 'absolute',
            top: '24px',
            left: '24px',
            zIndex: 10
          }}>
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              margin: 0,
              marginBottom: '4px'
            }}>
              Logic Flow Canvas
            </h3>
            <p style={{
              fontSize: '12px',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
              margin: 0
            }}>
              {nodes.length} question{nodes.length !== 1 ? 's' : ''} configured
            </p>
          </div>

          {/* View Mode Toggle */}
          <div style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            zIndex: 10,
            display: 'flex',
            gap: '8px',
            backgroundColor: 'rgba(30, 41, 59, 0.8)',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            backdropFilter: 'blur(10px)'
          }}>
            <button
              onClick={() => setViewMode('flow')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                backgroundColor: viewMode === 'flow' ? 'var(--brand-blue)' : 'transparent',
                color: viewMode === 'flow' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: 'var(--font-heading)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (viewMode !== 'flow') {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (viewMode !== 'flow') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <Workflow size={16} />
              Flow
            </button>
            <button
              onClick={() => setViewMode('outline')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                backgroundColor: viewMode === 'outline' ? 'var(--brand-blue)' : 'transparent',
                color: viewMode === 'outline' ? 'white' : 'var(--text-secondary)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: 'var(--font-heading)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (viewMode !== 'outline') {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (viewMode !== 'outline') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <List size={16} />
              Outline
            </button>
          </div>

          {/* Conditional View Rendering */}
          {viewMode === 'flow' ? (
            <div 
              ref={canvasRef}
              onMouseMove={onDrag}
              onMouseUp={stopDrag}
              onMouseLeave={stopDrag}
              onWheel={(e) => {
                e.preventDefault();
                const delta = e.deltaY > 0 ? -0.05 : 0.05;
                setZoom(Math.max(0.5, Math.min(2, zoom + delta)));
              }}
              style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(2, 6, 23, 0.3) 0%, rgba(15, 23, 42, 0.6) 100%)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(59, 130, 246, 0.1)',
              position: 'relative',
              marginTop: '60px',
              userSelect: 'none',
              overflow: 'hidden',
              cursor: isPanning ? 'grabbing' : 'grab'
            }}>
              {/* Zoomable/Pannable Container */}
              <div
                style={{
                  transform: `scale(${zoom}) translate(${panOffset.x / zoom}px, ${panOffset.y / zoom}px)`,
                  transformOrigin: '0 0',
                  width: '100%',
                  height: '100%',
                  transition: isPanning ? 'none' : 'transform 0.1s ease-out'
                }}
                onMouseDown={(e) => {
                  // Start panning only if not clicking on a node
                  if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === 'svg' || (e.target as HTMLElement).tagName === 'rect') {
                    startPan(e);
                  }
                }}
                onMouseMove={(e) => {
                  if (isPanning) {
                    onPan(e);
                  }
                }}
                onMouseUp={stopPan}
              >
              {/* Grid Pattern Background */}
              <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.3 }}>
                <defs>
                  <pattern id="canvas-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="rgba(59, 130, 246, 0.2)" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#canvas-grid)" />
              </svg>

              <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                {/* Curved Connection Lines between parent and children */}
                {nodes.map((node) => {
                  return node.children.map((childId) => {
                    const childNode = nodes.find(n => n.id === childId);
                    if (!childNode) return null;
                    
                    // Calculate start and end points - side to side (horizontal)
                    const nodeHeight = 80; // Approximate node height for center calculation
                    const x1 = node.x + 200; // Right side of parent (width is 200px)
                    const y1 = node.y + nodeHeight / 2; // Center of parent node
                    const x2 = childNode.x; // Left side of child
                    const y2 = childNode.y + nodeHeight / 2; // Center of child node
                    
                    // Calculate control points for smooth horizontal curve
                    const distance = Math.abs(x2 - x1);
                    const curveAmount = Math.min(distance * 0.5, 80);
                    
                    // Create path with cubic bezier curve (horizontal)
                    const path = `M ${x1},${y1} C ${x1 + curveAmount},${y1} ${x2 - curveAmount},${y2} ${x2},${y2}`;
                    
                    return (
                      <path
                        key={`line-${node.id}-${childId}`}
                        d={path}
                        stroke="var(--brand-blue)"
                        strokeWidth="2.5"
                        fill="none"
                        opacity="0.7"
                        style={{
                          filter: 'drop-shadow(0 0 3px rgba(59, 130, 246, 0.4))'
                        }}
                      />
                    );
                  });
                })}

                {/* Start Node */}
                <g>
                  <circle cx="50" cy="50" r="25" fill="var(--status-success)" opacity="0.3" />
                  <circle cx="50" cy="50" r="15" fill="var(--status-success)" />
                  <text
                    x="50"
                    y="90"
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="11"
                    fontFamily="var(--font-body)"
                    fontWeight="600"
                  >
                    START
                  </text>
                </g>
              </svg>

              {/* Question Nodes */}
              {nodes.map((node, index) => {
                const qt = questionTypes.find(q => q.type === node.type);
                const Icon = qt?.icon || Type;
                const color = qt?.color || '#3B82F6';
                const isSelected = selectedNode === node.id;
                const isEditing = editingNode === node.id;

                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node.id)}
                    style={{
                      position: 'absolute',
                      left: `${node.x}px`,
                      top: `${node.y}px`,
                      width: '200px',
                      padding: '16px',
                      backgroundColor: 'var(--bg-card)',
                      border: `2px solid ${isSelected ? color : color}`,
                      borderRadius: 'var(--radius-md)',
                      cursor: draggedNode ? 'grabbing' : 'grab',
                      boxShadow: isSelected ? `0 0 30px ${color}60` : `0 0 20px ${color}40`,
                      transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                      transition: 'all 0.2s ease',
                      zIndex: isSelected ? 10 : 5
                    }}
                    onMouseDown={(e) => {
                      // Prevent drag if clicking on buttons
                      if ((e.target as HTMLElement).tagName !== 'BUTTON' && 
                          (e.target as HTMLElement).tagName !== 'INPUT' &&
                          !(e.target as HTMLElement).closest('button')) {
                        startDrag(node.id, e);
                      }
                    }}
                  >
                    {/* Action Buttons - Show on hover or when selected */}
                    {isSelected && (
                      <div style={{
                        position: 'absolute',
                        top: '-12px',
                        right: '-12px',
                        display: 'flex',
                        gap: '6px',
                        zIndex: 20
                      }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            startEditing(node.id, node.title);
                          }}
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--brand-blue)',
                            border: '2px solid var(--bg-card)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                            transition: 'transform 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                          <Edit2 size={14} color="white" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNode(node.id);
                          }}
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--status-danger)',
                            border: '2px solid var(--bg-card)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                            transition: 'transform 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                          <Trash2 size={14} color="white" />
                        </button>
                      </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: `${color}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Icon size={16} style={{ color }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontSize: '10px',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          color: color,
                          marginBottom: '4px',
                          fontFamily: 'var(--font-body)',
                          letterSpacing: '0.5px'
                        }}>
                          Q{index + 1} • {qt?.label}
                        </div>
                        
                        {/* Editable Title */}
                        {isEditing ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <input
                              type="text"
                              value={editingTitle}
                              onChange={(e) => setEditingTitle(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  saveEdit(node.id);
                                } else if (e.key === 'Escape') {
                                  cancelEdit();
                                }
                              }}
                              autoFocus
                              onClick={(e) => e.stopPropagation()}
                              style={{
                                width: '100%',
                                padding: '4px 6px',
                                fontSize: '13px',
                                fontWeight: '600',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-heading)',
                                backgroundColor: 'var(--bg-input)',
                                border: '1px solid var(--brand-blue)',
                                borderRadius: '4px',
                                outline: 'none'
                              }}
                            />
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  saveEdit(node.id);
                                }}
                                style={{
                                  flex: 1,
                                  padding: '4px',
                                  fontSize: '10px',
                                  fontWeight: '600',
                                  backgroundColor: 'var(--brand-blue)',
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                  fontFamily: 'var(--font-body)'
                                }}
                              >
                                Save
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  cancelEdit();
                                }}
                                style={{
                                  flex: 1,
                                  padding: '4px',
                                  fontSize: '10px',
                                  fontWeight: '600',
                                  backgroundColor: 'transparent',
                                  color: 'var(--text-secondary)',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                  fontFamily: 'var(--font-body)'
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div style={{
                            fontSize: '13px',
                            fontWeight: '600',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-heading)',
                            lineHeight: '1.3'
                          }}>
                            {node.title}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Question-Specific Content */}
                    {!isEditing && isSelected && (
                      <div style={{ marginTop: '12px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }} onClick={(e) => e.stopPropagation()}>
                        {/* Multiple Choice / Card Select Options */}
                        {(node.type === 'multiple' || node.type === 'cards') && (
                          <div>
                            <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
                              Options
                            </div>
                            {node.options?.map((option, i) => (
                              <div key={i} style={{ display: 'flex', gap: '6px', marginBottom: '6px', alignItems: 'center' }}>
                                <input
                                  type="text"
                                  value={option}
                                  onChange={(e) => updateOption(node.id, i, e.target.value)}
                                  onClick={(e) => e.stopPropagation()}
                                  style={{
                                    flex: 1,
                                    padding: '6px 8px',
                                    fontSize: '11px',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'var(--font-body)',
                                    backgroundColor: 'var(--bg-input)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '4px',
                                    outline: 'none'
                                  }}
                                />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteOption(node.id, i);
                                  }}
                                  style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '4px',
                                    backgroundColor: 'var(--status-danger)',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    opacity: 0.8
                                  }}
                                  onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                  onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
                                >
                                  <X size={12} color="white" />
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                addOption(node.id);
                              }}
                              style={{
                                width: '100%',
                                padding: '6px',
                                fontSize: '10px',
                                fontWeight: '600',
                                backgroundColor: `${color}20`,
                                color: color,
                                border: `1px solid ${color}`,
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontFamily: 'var(--font-body)',
                                marginTop: '4px'
                              }}
                            >
                              + Add Option
                            </button>
                          </div>
                        )}
                        
                        {/* Rating Slider Config */}
                        {node.type === 'rating' && node.ratingConfig && (
                          <div>
                            <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
                              Rating Settings
                            </div>
                            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                              <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'block', fontFamily: 'var(--font-body)' }}>Min</label>
                                <input
                                  type="number"
                                  value={node.ratingConfig.min}
                                  onChange={(e) => updateRatingConfig(node.id, { min: parseInt(e.target.value) || 1 })}
                                  onClick={(e) => e.stopPropagation()}
                                  style={{
                                    width: '100%',
                                    padding: '6px 8px',
                                    fontSize: '11px',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'var(--font-body)',
                                    backgroundColor: 'var(--bg-input)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '4px',
                                    outline: 'none'
                                  }}
                                />
                              </div>
                              <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'block', fontFamily: 'var(--font-body)' }}>Max</label>
                                <input
                                  type="number"
                                  value={node.ratingConfig.max}
                                  onChange={(e) => updateRatingConfig(node.id, { max: parseInt(e.target.value) || 5 })}
                                  onClick={(e) => e.stopPropagation()}
                                  style={{
                                    width: '100%',
                                    padding: '6px 8px',
                                    fontSize: '11px',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'var(--font-body)',
                                    backgroundColor: 'var(--bg-input)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '4px',
                                    outline: 'none'
                                  }}
                                />
                              </div>
                            </div>
                            <div style={{ marginBottom: '6px' }}>
                              <label style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'block', fontFamily: 'var(--font-body)' }}>Min Label</label>
                              <input
                                type="text"
                                value={node.ratingConfig.minLabel || ''}
                                onChange={(e) => updateRatingConfig(node.id, { minLabel: e.target.value })}
                                onClick={(e) => e.stopPropagation()}
                                placeholder="e.g., Not Satisfied"
                                style={{
                                  width: '100%',
                                  padding: '6px 8px',
                                  fontSize: '11px',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-body)',
                                  backgroundColor: 'var(--bg-input)',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: '4px',
                                  outline: 'none'
                                }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'block', fontFamily: 'var(--font-body)' }}>Max Label</label>
                              <input
                                type="text"
                                value={node.ratingConfig.maxLabel || ''}
                                onChange={(e) => updateRatingConfig(node.id, { maxLabel: e.target.value })}
                                onClick={(e) => e.stopPropagation()}
                                placeholder="e.g., Very Satisfied"
                                style={{
                                  width: '100%',
                                  padding: '6px 8px',
                                  fontSize: '11px',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-body)',
                                  backgroundColor: 'var(--bg-input)',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: '4px',
                                  outline: 'none'
                                }}
                              />
                            </div>
                          </div>
                        )}
                        
                        {/* Text Input Config */}
                        {node.type === 'text' && node.textConfig && (
                          <div>
                            <div style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
                              Text Settings
                            </div>
                            <div style={{ marginBottom: '8px' }}>
                              <label style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'block', fontFamily: 'var(--font-body)' }}>Placeholder</label>
                              <input
                                type="text"
                                value={node.textConfig.placeholder || ''}
                                onChange={(e) => updateTextConfig(node.id, { placeholder: e.target.value })}
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                  width: '100%',
                                  padding: '6px 8px',
                                  fontSize: '11px',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-body)',
                                  backgroundColor: 'var(--bg-input)',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: '4px',
                                  outline: 'none'
                                }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'block', fontFamily: 'var(--font-body)' }}>Max Length</label>
                              <input
                                type="number"
                                value={node.textConfig.maxLength || 500}
                                onChange={(e) => updateTextConfig(node.id, { maxLength: parseInt(e.target.value) || 500 })}
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                  width: '100%',
                                  padding: '6px 8px',
                                  fontSize: '11px',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-body)',
                                  backgroundColor: 'var(--bg-input)',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: '4px',
                                  outline: 'none'
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Connection Point with Add Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowAddMenu(showAddMenu === node.id ? null : node.id);
                      }}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        right: '-14px',
                        transform: 'translateY(-50%)',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: color,
                        border: '3px solid var(--bg-card)',
                        boxShadow: `0 0 15px ${color}80`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        zIndex: 100
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-50%) scale(1.15)';
                        e.currentTarget.style.boxShadow = `0 0 25px ${color}`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                        e.currentTarget.style.boxShadow = `0 0 15px ${color}80`;
                      }}
                    >
                      <Plus size={16} color="white" strokeWidth={3} />
                    </button>

                    {/* Add Question Menu Popup */}
                    {showAddMenu === node.id && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '50%',
                          right: '-220px',
                          transform: 'translateY(-50%)',
                          width: '200px',
                          backgroundColor: 'var(--bg-card)',
                          border: '2px solid var(--brand-blue)',
                          borderRadius: 'var(--radius-md)',
                          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                          padding: '8px',
                          zIndex: 200,
                          backdropFilter: 'blur(10px)'
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div style={{
                          fontSize: '10px',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          color: 'var(--text-secondary)',
                          marginBottom: '8px',
                          padding: '0 8px',
                          fontFamily: 'var(--font-body)',
                          letterSpacing: '1px'
                        }}>
                          Add Question
                        </div>
                        
                        {questionTypes.map((qt) => {
                          const QIcon = qt.icon;
                          return (
                            <button
                              key={qt.type}
                              onClick={(e) => {
                                e.stopPropagation();
                                addNode(qt.type, node.id);
                              }}
                              style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '10px',
                                backgroundColor: 'rgba(15, 23, 42, 0.5)',
                                border: `1px solid ${qt.color}33`,
                                borderRadius: 'var(--radius-sm)',
                                cursor: 'pointer',
                                marginBottom: '4px',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = `${qt.color}20`;
                                e.currentTarget.style.borderColor = qt.color;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.5)';
                                e.currentTarget.style.borderColor = `${qt.color}33`;
                              }}
                            >
                              <div style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '4px',
                                backgroundColor: `${qt.color}30`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                              }}>
                                <QIcon size={14} style={{ color: qt.color }} />
                              </div>
                              <div style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '12px',
                                fontWeight: '600',
                                color: 'var(--text-primary)',
                                flex: 1,
                                textAlign: 'left'
                              }}>
                                {qt.label}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
              </div>
            </div>
          ) : (
            <div style={{ padding: '24px' }}>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '16px',
                fontWeight: '600',
                color: 'var(--text-primary)',
                marginBottom: '16px'
              }}>
                Question Outline
              </h3>
              <ol style={{ listStyleType: 'decimal', paddingLeft: '24px' }}>
                {nodes.map((node, index) => {
                  const qt = questionTypes.find(q => q.type === node.type);
                  const Icon = qt?.icon || Type;
                  const color = qt?.color || '#3B82F6';
                  const isSelected = selectedNode === node.id;
                  const isEditing = editingNode === node.id;

                  return (
                    <li
                      key={node.id}
                      onClick={() => setSelectedNode(node.id)}
                      style={{
                        marginBottom: '16px',
                        cursor: 'pointer',
                        backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-md)',
                        transition: 'background-color 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: `${color}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Icon size={16} style={{ color }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontSize: '10px',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            color: color,
                            marginBottom: '4px',
                            fontFamily: 'var(--font-body)',
                            letterSpacing: '0.5px'
                          }}>
                            Q{index + 1} • {qt?.label}
                          </div>
                          
                          {/* Editable Title */}
                          {isEditing ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              <input
                                type="text"
                                value={editingTitle}
                                onChange={(e) => setEditingTitle(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    saveEdit(node.id);
                                  } else if (e.key === 'Escape') {
                                    cancelEdit();
                                  }
                                }}
                                autoFocus
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                  width: '100%',
                                  padding: '4px 6px',
                                  fontSize: '13px',
                                  fontWeight: '600',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-heading)',
                                  backgroundColor: 'var(--bg-input)',
                                  border: '1px solid var(--brand-blue)',
                                  borderRadius: '4px',
                                  outline: 'none'
                                }}
                              />
                              <div style={{ display: 'flex', gap: '4px' }}>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    saveEdit(node.id);
                                  }}
                                  style={{
                                    flex: 1,
                                    padding: '4px',
                                    fontSize: '10px',
                                    fontWeight: '600',
                                    backgroundColor: 'var(--brand-blue)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontFamily: 'var(--font-body)'
                                  }}
                                >
                                  Save
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    cancelEdit();
                                  }}
                                  style={{
                                    flex: 1,
                                    padding: '4px',
                                    fontSize: '10px',
                                    fontWeight: '600',
                                    backgroundColor: 'transparent',
                                    color: 'var(--text-secondary)',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontFamily: 'var(--font-body)'
                                  }}
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div style={{
                                fontSize: '13px',
                                fontWeight: '600',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-heading)',
                                lineHeight: '1.3'
                              }}>
                                {node.title}
                              </div>
                              
                              {/* Conditional Logic Display */}
                              {node.children.length > 0 && (
                                <div style={{
                                  marginTop: '8px',
                                  padding: '6px 8px',
                                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                                  border: '1px solid rgba(59, 130, 246, 0.3)',
                                  borderRadius: '4px'
                                }}>
                                  <div style={{
                                    fontSize: '9px',
                                    fontWeight: '600',
                                    textTransform: 'uppercase',
                                    color: 'var(--brand-blue)',
                                    marginBottom: '4px',
                                    fontFamily: 'var(--font-body)',
                                    letterSpacing: '0.5px'
                                  }}>
                                    Logic Branches
                                  </div>
                                  {node.children.map((childId, idx) => {
                                    const childNode = nodes.find(n => n.id === childId);
                                    const childIndex = nodes.findIndex(n => n.id === childId);
                                    if (!childNode) return null;
                                    
                                    return (
                                      <div key={childId} style={{
                                        fontSize: '11px',
                                        color: 'var(--text-secondary)',
                                        fontFamily: 'var(--font-body)',
                                        marginTop: idx > 0 ? '2px' : '0'
                                      }}>
                                        {node.type === 'multiple' ? (
                                          <>
                                            <span style={{ color: 'var(--brand-yellow)', fontWeight: '600' }}>
                                              If Option {String.fromCharCode(65 + idx)}
                                            </span>
                                            {' → '}
                                            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                                              Q{childIndex + 1}
                                            </span>
                                          </>
                                        ) : (
                                          <>
                                            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                                              Next → Q{childIndex + 1}
                                            </span>
                                            <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>
                                              ({childNode.title})
                                            </span>
                                          </>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* Canvas Controls */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            right: '24px',
            display: 'flex',
            gap: '8px',
            zIndex: 10
          }}>
            <button
              onClick={zoomOut}
              style={{
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
                e.currentTarget.style.borderColor = 'var(--brand-blue)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.9)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <ZoomOut size={18} />
            </button>
            <div style={{
              padding: '8px 12px',
              backgroundColor: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-primary)',
              fontSize: '12px',
              fontFamily: 'var(--font-body)',
              fontWeight: '600',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              {Math.round(zoom * 100)}%
            </div>
            <button
              onClick={zoomIn}
              style={{
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
                e.currentTarget.style.borderColor = 'var(--brand-blue)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.9)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <ZoomIn size={18} />
            </button>
            <button
              onClick={resetView}
              style={{
                padding: '8px 12px',
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-secondary)',
                fontSize: '12px',
                fontFamily: 'var(--font-body)',
                fontWeight: '600',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
                e.currentTarget.style.borderColor = 'var(--brand-blue)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.9)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <Maximize2 size={14} style={{ marginRight: '4px' }} />
              Reset
            </button>
            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              style={{
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isFullscreen ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.9)',
                border: `1px solid ${isFullscreen ? 'var(--brand-blue)' : 'var(--border-subtle)'}`,
                borderRadius: 'var(--radius-sm)',
                color: isFullscreen ? 'var(--brand-blue)' : 'var(--text-secondary)',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
                e.currentTarget.style.borderColor = 'var(--brand-blue)';
                e.currentTarget.style.color = 'var(--brand-blue)';
              }}
              onMouseLeave={(e) => {
                if (!isFullscreen) {
                  e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.9)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                } else {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
                  e.currentTarget.style.borderColor = 'var(--brand-blue)';
                  e.currentTarget.style.color = 'var(--brand-blue)';
                }
              }}
            >
              <Maximize2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}