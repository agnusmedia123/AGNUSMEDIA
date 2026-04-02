import React, { useState, useRef, useEffect } from 'react';
import { Play, StopCircle, Copy, Trash2, Move, Plus, List } from 'lucide-react';
import './element-inspector.css';

function getElementInfo(el) {
  if (!el) return '';
  const rect = el.getBoundingClientRect();
  const computed = window.getComputedStyle(el);
  const attrs = Array.from(el.attributes)
    .map(a => `${a.name}="${a.value}"`).join(' ');
  
  const details = [
    `ELEMENT: <${el.tagName.toLowerCase()}>`,
    `LOCATION: X: ${Math.round(rect.left)}, Y: ${Math.round(rect.top)}`,
    `DIMENSIONS: Width: ${Math.round(rect.width)}px, Height: ${Math.round(rect.height)}px`,
    `CLASSES: ${el.className || '-'}`,
    `ID: ${el.id || '-'}`,
    `TEXT CONTENT: ${el.innerText?.slice(0, 200) || '-'}`,
    `HTML: <${el.tagName.toLowerCase()} ${attrs}>...</${el.tagName.toLowerCase()}>`,
    `STYLES: { display: ${computed.display}; position: ${computed.position}; top: ${computed.top}; left: ${computed.left}; width: ${computed.width}; height: ${computed.height}; color: ${computed.color}; background: ${computed.backgroundColor}; font: ${computed.font}; }`,
  ].join('\n');
  
  return `I am indicating to this "${details}"`;
}

export default function ElementInspector() {
  const [active, setActive] = useState(false);
  const [output, setOutput] = useState('');
  const [hovered, setHovered] = useState(null);
  const [position, setPosition] = useState({ x: 32, y: 32 }); // Default position
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedElements, setSelectedElements] = useState([]);
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const overlayRef = useRef();
  const panelRef = useRef();

  // Highlight overlay logic
  useEffect(() => {
    if (!active) {
      setHovered(null);
      document.body.style.cursor = '';
      return;
    }
    document.body.style.cursor = 'crosshair';
    const onMouseMove = e => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el || el === overlayRef.current || el.closest('.element-inspector-panel')) {
        setHovered(null);
        return;
      }
      setHovered(el);
    };
    const onClick = e => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el && !el.closest('.element-inspector-panel')) {
        e.preventDefault();
        e.stopPropagation();
        
        if (multiSelectMode) {
          // Add to selected elements list
          const elementInfo = getElementInfo(el);
          const elementId = `${el.tagName.toLowerCase()}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          
          const newElement = {
            id: elementId,
            element: el,
            info: elementInfo,
            timestamp: new Date().toLocaleTimeString()
          };
          
          const updatedElements = [...selectedElements, newElement];
          setSelectedElements(updatedElements);
          
          // Update output with all selected elements in new format
          if (updatedElements.length === 1) {
            // First element - show with "I am indicating to this"
            setOutput(updatedElements[0].info);
          } else {
            // Multiple elements - show with "AND" separators
            const firstElement = updatedElements[0].info;
            const remainingElements = updatedElements.slice(1).map(item => {
              // Remove "I am indicating to this" from subsequent elements and add "AND"
              const cleanInfo = item.info.replace(/^I am indicating to this "/, '').replace(/"$/, '');
              return `AND "${cleanInfo}"`;
            }).join('\n\n');
            
            setOutput(`${firstElement}\n\n${remainingElements}`);
          }
        } else {
          // Single element mode
          setOutput(getElementInfo(el));
        }
      }
    };
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setActive(false);
        setMultiSelectMode(false);
      }
    };
    window.addEventListener('mousemove', onMouseMove, true);
    window.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('mousemove', onMouseMove, true);
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('keydown', onKeyDown, true);
      document.body.style.cursor = '';
      setHovered(null);
    };
  }, [active, hovered, multiSelectMode, selectedElements]);

  // Overlay rendering
  useEffect(() => {
    if (!hovered || !active) return;
    const rect = hovered.getBoundingClientRect();
    const overlay = overlayRef.current;
    overlay.style.display = 'block';
    overlay.style.left = `${rect.left + window.scrollX}px`;
    overlay.style.top = `${rect.top + window.scrollY}px`;
    overlay.style.width = `${rect.width}px`;
    overlay.style.height = `${rect.height}px`;
    overlay.querySelector('.element-inspector-label').textContent = hovered.tagName.toLowerCase();
    overlay.querySelector('.element-inspector-dim').textContent = `${Math.round(rect.width)} x ${Math.round(rect.height)}`;
  }, [hovered, active]);

  // Dragging functionality
  const handleMouseDown = (e) => {
    if (e.target.closest('.inspector-toggle') || e.target.closest('.inspector-copy') || e.target.closest('.inspector-clear') || e.target.closest('.inspector-multi-select') || e.target.closest('.inspector-clear-all')) {
      return; // Don't start dragging if clicking on buttons
    }
    
    const rect = panelRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
    document.body.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    // Keep panel within viewport bounds
    const maxX = window.innerWidth - 340; // panel width
    const maxY = window.innerHeight - 400; // approximate panel height
    
    setPosition({
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(0, Math.min(newY, maxY))
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    document.body.style.cursor = active ? 'crosshair' : '';
  };

  // Add global mouse event listeners for dragging
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };
  
  const handleClear = () => {
    setOutput('');
    setSelectedElements([]);
  };
  
  const handleClearAll = () => {
    setSelectedElements([]);
    setOutput('');
  };
  
  const toggleMultiSelect = () => {
    setMultiSelectMode(!multiSelectMode);
    if (!multiSelectMode) {
      // Switching to multi-select mode
      setSelectedElements([]);
      setOutput('Multi-select mode activated. Click elements to add them to the list.\n\n');
    } else {
      // Switching back to single mode
      setSelectedElements([]);
      setOutput('');
    }
  };

  const removeElement = (elementId) => {
    const updatedElements = selectedElements.filter(el => el.id !== elementId);
    setSelectedElements(updatedElements);
    
    if (updatedElements.length === 0) {
      setOutput('Multi-select mode activated. Click elements to add them to the list.\n\n');
    } else if (updatedElements.length === 1) {
      // Only one element left - show with "I am indicating to this"
      setOutput(updatedElements[0].info);
    } else {
      // Multiple elements - show with "AND" separators
      const firstElement = updatedElements[0].info;
      const remainingElements = updatedElements.slice(1).map(item => {
        // Remove "I am indicating to this" from subsequent elements and add "AND"
        const cleanInfo = item.info.replace(/^I am indicating to this "/, '').replace(/"$/, '');
        return `AND "${cleanInfo}"`;
      }).join('\n\n');
      
      setOutput(`${firstElement}\n\n${remainingElements}`);
    }
  };

  return (
    <>
      <div 
        ref={panelRef}
        className={`element-inspector-panel ${isDragging ? 'dragging' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        onMouseDown={handleMouseDown}
      >
        {/* Draggable header */}
        <div className="inspector-header">
          <div className="inspector-drag-handle">
            <Move size={16} />
            <span>Element Inspector</span>
          </div>
        </div>
        
        <button
          className={`inspector-toggle ${active ? 'active' : ''}`}
          onClick={() => setActive(a => !a)}
        >
          {active ? <StopCircle size={18} /> : <Play size={18} />}
          {active ? 'Stop Inspector' : 'Start Inspector'}
        </button>
        
        <div className="inspector-controls">
          <button
            className={`inspector-multi-select ${multiSelectMode ? 'active' : ''}`}
            onClick={toggleMultiSelect}
            title={multiSelectMode ? 'Switch to single element mode' : 'Switch to multi-select mode'}
          >
            <List size={16} />
            {multiSelectMode ? 'Single Mode' : 'Multi Mode'}
          </button>
          
          {multiSelectMode && selectedElements.length > 0 && (
            <button
              className="inspector-clear-all"
              onClick={handleClearAll}
              title="Clear all selected elements"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}
        </div>
        
        <div className="inspector-status">
          <span className={`status-dot ${active ? 'on' : 'off'}`}></span>
          <span>
            {active 
              ? multiSelectMode 
                ? `Multi-Select Active (${selectedElements.length} elements)` 
                : 'Inspector Active' 
              : 'Inspector Inactive'
            }
          </span>
        </div>
        
        {multiSelectMode && selectedElements.length > 0 && (
          <div className="selected-elements-list">
            <h4>Selected Elements ({selectedElements.length})</h4>
            <div className="elements-list">
              {selectedElements.map((item, index) => (
                <div key={item.id} className="element-item">
                  <span className="element-index">#{index + 1}</span>
                  <span className="element-tag">{item.element.tagName.toLowerCase()}</span>
                  <span className="element-time">{item.timestamp}</span>
                  <button 
                    className="remove-element"
                    onClick={() => removeElement(item.id)}
                    title="Remove this element"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="inspector-textarea-wrap">
          <textarea
            className="inspector-textarea"
            value={output}
            onChange={e => setOutput(e.target.value)}
            rows={10}
            spellCheck={false}
            placeholder={multiSelectMode ? "Multi-select mode: Click elements to add them to the list..." : "Click on any element to inspect it..."}
          />
          <button className="inspector-copy" onClick={handleCopy} title="Copy"><Copy size={16} /></button>
          <button className="inspector-clear" onClick={handleClear} title="Clear"><Trash2 size={16} /></button>
        </div>
      </div>
      {/* Overlay for highlight */}
      <div ref={overlayRef} className="element-inspector-overlay" style={{display:'none'}}>
        <div className="element-inspector-label"></div>
        <div className="element-inspector-dim"></div>
      </div>
    </>
  );
} 