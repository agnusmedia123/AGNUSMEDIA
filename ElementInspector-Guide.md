# ElementInspector Tool - Complete Reuse Guide

A comprehensive guide for extracting and reusing the enhanced ElementInspector tool in other React projects.

## 📋 Table of Contents
- [Overview](#overview)
- [New Features](#new-features)
- [Method 1: NPM Package (Advanced)](#method-1-npm-package-advanced)
- [Method 2: Copy-Paste (Recommended for Personal Use)](#method-2-copy-paste-recommended-for-personal-use)
- [Method 3: GitHub Gist](#method-3-github-gist)
- [Usage Examples](#usage-examples)
- [Customization Options](#customization-options)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

The ElementInspector is a powerful React component that allows you to inspect DOM elements by hovering over them and clicking to get detailed information. It's perfect for debugging and understanding your UI structure.

**Features:**
- 🔍 Hover highlighting of elements
- 📊 Detailed element information (dimensions, classes, styles, etc.)
- 📋 Copy to clipboard functionality
- 🎨 Dark/Light theme support
- 📱 Responsive design
- ⌨️ Keyboard shortcuts (ESC to stop)
- 🖱️ **Draggable panel** - Move anywhere on screen
- 🔢 **Multi-element selection** - Select and compare multiple elements
- 📝 **Smart output formatting** - Clean "I am indicating to this" format

## 🚀 New Features

### **1. Draggable Panel**
- ✅ **Click and drag** anywhere on the panel to move it
- ✅ **Visual feedback** with cursor changes (grab/grabbing)
- ✅ **Boundary constraints** - panel stays within viewport
- ✅ **Drag handle header** with move icon and title
- ✅ **Button protection** - clicking buttons doesn't start dragging

### **2. Multi-Element Selection**
- ✅ **Single Mode**: Traditional single element inspection
- ✅ **Multi Mode**: Select multiple elements and see all details
- ✅ **Element counter**: Shows how many elements are selected
- ✅ **Individual removal**: Remove specific elements with × button
- ✅ **Clear All**: Remove all selected elements at once

### **3. Smart Output Formatting**
- ✅ **"I am indicating to this"** appears only once at the beginning
- ✅ **"AND" separators** for multiple elements
- ✅ **Clean formatting** - no repetitive prefixes
- ✅ **Real-time updates** as you add/remove elements

## 📋 Method 1: NPM Package (Advanced)

### Step 1: Create Package Structure
```bash
mkdir react-element-inspector
cd react-element-inspector
```

### Step 2: Initialize Package
```bash
npm init -y
```

### Step 3: Install Dependencies
```bash
npm install --save-dev @rollup/plugin-commonjs @rollup/plugin-node-resolve @rollup/plugin-typescript @types/react rollup rollup-plugin-peer-deps-external typescript
npm install lucide-react
```

### Step 4: Create Files

#### `package.json`
```json
{
  "name": "react-element-inspector",
  "version": "1.0.0",
  "description": "A React component for inspecting DOM elements with hover highlighting, draggable panel, and multi-element selection",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist",
    "README.md"
  ],
  "scripts": {
    "build": "rollup -c",
    "dev": "rollup -c -w",
    "prepublishOnly": "npm run build"
  },
  "keywords": [
    "react",
    "element-inspector",
    "dom-inspector",
    "debug-tool",
    "developer-tool",
    "draggable",
    "multi-select"
  ],
  "author": "Your Name",
  "license": "MIT",
  "peerDependencies": {
    "react": ">=16.8.0",
    "react-dom": ">=16.8.0"
  },
  "devDependencies": {
    "@rollup/plugin-commonjs": "^22.0.0",
    "@rollup/plugin-node-resolve": "^13.3.0",
    "@rollup/plugin-typescript": "^8.3.3",
    "@types/react": "^18.0.0",
    "rollup": "^2.75.0",
    "rollup-plugin-peer-deps-external": "^2.2.4",
    "typescript": "^4.7.0"
  },
  "dependencies": {
    "lucide-react": "^0.263.1"
  }
}
```

#### `src/ElementInspector.tsx`
```tsx
import React, { useState, useRef, useEffect } from 'react';
import { Play, StopCircle, Copy, Trash2, Move, List } from 'lucide-react';
import './element-inspector.css';

interface ElementInfo {
  tagName: string;
  location: { x: number; y: number };
  dimensions: { width: number; height: number };
  classes: string;
  id: string;
  textContent: string;
  html: string;
  styles: string;
}

function getElementInfo(el: Element): string {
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
    `TEXT CONTENT: ${el.textContent?.slice(0, 200) || '-'}`,
    `HTML: <${el.tagName.toLowerCase()} ${attrs}>...</${el.tagName.toLowerCase()}>`,
    `STYLES: { display: ${computed.display}; position: ${computed.position}; top: ${computed.top}; left: ${computed.left}; width: ${computed.width}; height: ${computed.height}; color: ${computed.color}; background: ${computed.backgroundColor}; font: ${computed.font}; }`,
  ].join('\n');
  
  return `I am indicating to this "${details}"`;
}

interface ElementInspectorProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  theme?: 'dark' | 'light';
  enabled?: boolean;
  onToggle?: (active: boolean) => void;
}

export default function ElementInspector({ 
  position = 'top-right',
  theme = 'dark',
  enabled = true,
  onToggle
}: ElementInspectorProps) {
  const [active, setActive] = useState(false);
  const [output, setOutput] = useState('');
  const [hovered, setHovered] = useState<Element | null>(null);
  const [position, setPosition] = useState({ x: 32, y: 32 }); // Default position
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedElements, setSelectedElements] = useState([]);
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  if (!enabled) return null;

  // Highlight overlay logic
  useEffect(() => {
    if (!active) {
      setHovered(null);
      document.body.style.cursor = '';
      return;
    }
    document.body.style.cursor = 'crosshair';
    
    const onMouseMove = (e: MouseEvent) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el || el === overlayRef.current || el.closest('.element-inspector-panel')) {
        setHovered(null);
        return;
      }
      setHovered(el);
    };
    
    const onClick = (e: MouseEvent) => {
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
    
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(false);
        setMultiSelectMode(false);
        onToggle?.(false);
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
  }, [active, onToggle, multiSelectMode, selectedElements]);

  // Overlay rendering
  useEffect(() => {
    if (!hovered || !active || !overlayRef.current) return;
    const rect = hovered.getBoundingClientRect();
    const overlay = overlayRef.current;
    overlay.style.display = 'block';
    overlay.style.left = `${rect.left + window.scrollX}px`;
    overlay.style.top = `${rect.top + window.scrollY}px`;
    overlay.style.width = `${rect.width}px`;
    overlay.style.height = `${rect.height}px`;
    
    const label = overlay.querySelector('.element-inspector-label');
    const dim = overlay.querySelector('.element-inspector-dim');
    
    if (label) label.textContent = hovered.tagName.toLowerCase();
    if (dim) dim.textContent = `${Math.round(rect.width)} x ${Math.round(rect.height)}`;
  }, [hovered, active]);

  // Dragging functionality
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target.closest('.inspector-toggle') || e.target.closest('.inspector-copy') || e.target.closest('.inspector-clear') || e.target.closest('.inspector-multi-select') || e.target.closest('.inspector-clear-all')) {
      return; // Don't start dragging if clicking on buttons
    }
    
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
    document.body.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e: MouseEvent) => {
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

  const handleToggle = () => {
    const newActive = !active;
    setActive(newActive);
    onToggle?.(newActive);
  };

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

  const removeElement = (elementId: string) => {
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

  const positionClasses = {
    'top-right': 'top-8 right-8',
    'top-left': 'top-8 left-8',
    'bottom-right': 'bottom-8 right-8',
    'bottom-left': 'bottom-8 left-8'
  };

  return (
    <>
      <div 
        ref={panelRef}
        className={`element-inspector-panel ${positionClasses[position]} ${theme} ${isDragging ? 'dragging' : ''}`}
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
          onClick={handleToggle}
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
          <button className="inspector-copy" onClick={handleCopy} title="Copy">
            <Copy size={16} />
          </button>
          <button className="inspector-clear" onClick={handleClear} title="Clear">
            <Trash2 size={16} />
          </button>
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
```

#### `src/element-inspector.css`
```css
.element-inspector-panel {
  position: fixed;
  z-index: 99999;
  background: #181A20;
  border-radius: 1rem;
  box-shadow: 0 8px 32px rgba(0,0,0,0.25);
  padding: 0;
  min-width: 340px;
  max-width: 98vw;
  color: #fff;
  border: 1px solid #23272F;
  display: flex;
  flex-direction: column;
  font-family: 'Inter', 'Menlo', 'monospace', monospace;
  user-select: none;
  transition: box-shadow 0.2s ease;
}

.element-inspector-panel.dragging {
  box-shadow: 0 12px 40px rgba(0,0,0,0.4);
  border-color: #22d3ee;
}

/* Draggable header */
.inspector-header {
  background: #23272F;
  border-radius: 1rem 1rem 0 0;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid #2A3047;
  cursor: grab;
}

.inspector-header:active {
  cursor: grabbing;
}

.inspector-drag-handle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.9rem;
  color: #a7ffeb;
  opacity: 0.8;
  transition: opacity 0.2s ease;
}

.inspector-drag-handle:hover {
  opacity: 1;
}

.inspector-drag-handle svg {
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.inspector-drag-handle:hover svg {
  opacity: 1;
}

/* Content area */
.element-inspector-panel > *:not(.inspector-header) {
  padding: 0 1.5rem;
}

.element-inspector-panel > *:last-child {
  padding-bottom: 1.5rem;
}

.inspector-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1rem;
  border: none;
  border-radius: 999px;
  padding: 0.5rem 1.5rem;
  background: #2dd4bf;
  color: #181A20;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  margin-top: 1rem;
}

.inspector-toggle.active {
  background: #ef4444;
  color: #fff;
}

/* Multi-select controls */
.inspector-controls {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.inspector-multi-select {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  border-radius: 0.5rem;
  padding: 0.4rem 0.8rem;
  background: #374151;
  color: #d1d5db;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #4b5563;
}

.inspector-multi-select:hover {
  background: #4b5563;
  color: #f9fafb;
}

.inspector-multi-select.active {
  background: #22d3ee;
  color: #181A20;
  border-color: #22d3ee;
}

.inspector-clear-all {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  border-radius: 0.5rem;
  padding: 0.4rem 0.8rem;
  background: #dc2626;
  color: #fef2f2;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #dc2626;
}

.inspector-clear-all:hover {
  background: #b91c1c;
  color: #fef2f2;
}

.inspector-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  margin-top: 1rem;
}

.status-dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  display: inline-block;
  background: #64748b;
  box-shadow: 0 0 6px #64748b44;
}

.status-dot.on {
  background: #22d3ee;
  box-shadow: 0 0 8px #22d3ee99;
}

.status-dot.off {
  background: #64748b;
}

/* Selected elements list */
.selected-elements-list {
  margin-top: 1rem;
  background: #23272F;
  border-radius: 0.5rem;
  padding: 1rem;
  border: 1px solid #374151;
}

.selected-elements-list h4 {
  margin: 0 0 0.75rem 0;
  font-size: 0.9rem;
  color: #a7ffeb;
  font-weight: 600;
}

.elements-list {
  max-height: 120px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.element-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: #1f2937;
  border-radius: 0.25rem;
  border: 1px solid #374151;
  font-size: 0.85rem;
  transition: all 0.2s ease;
}

.element-item:hover {
  background: #374151;
  border-color: #4b5563;
}

.element-index {
  background: #22d3ee;
  color: #181A20;
  font-weight: 700;
  padding: 0.1rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  min-width: 1.5rem;
  text-align: center;
}

.element-tag {
  color: #a7ffeb;
  font-weight: 600;
  flex: 1;
}

.element-time {
  color: #9ca3af;
  font-size: 0.75rem;
}

.remove-element {
  background: #dc2626;
  color: #fef2f2;
  border: none;
  border-radius: 50%;
  width: 1.2rem;
  height: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 700;
  transition: all 0.2s ease;
  line-height: 1;
}

.remove-element:hover {
  background: #b91c1c;
  transform: scale(1.1);
}

.inspector-textarea-wrap {
  position: relative;
  width: 100%;
  margin-top: 1rem;
}

.inspector-textarea {
  width: 100%;
  min-height: 160px;
  max-height: 320px;
  resize: vertical;
  background: #23272F;
  color: #a7ffeb;
  font-family: 'Menlo', 'monospace', monospace;
  font-size: 0.98rem;
  border-radius: 0.5rem;
  border: 1px solid #23272F;
  padding: 1rem 2.5rem 1rem 1rem;
  line-height: 1.5;
  outline: none;
  box-sizing: border-box;
}

.inspector-copy, .inspector-clear {
  position: absolute;
  top: 0.5rem;
  right: 2.2rem;
  background: none;
  border: none;
  color: #a7ffeb;
  cursor: pointer;
  padding: 0.2rem;
  transition: color 0.2s;
}

.inspector-clear {
  right: 0.5rem;
  color: #f87171;
}

.inspector-copy:hover {
  color: #22d3ee;
}

.inspector-clear:hover {
  color: #ef4444;
}

/* Overlay highlight */
.element-inspector-overlay {
  position: absolute;
  z-index: 99998;
  pointer-events: none;
  border: 2.5px solid #22d3ee;
  border-radius: 0.5rem;
  box-shadow: 0 0 0 4px #22d3ee33;
  background: rgba(34, 211, 238, 0.07);
  transition: all 0.12s cubic-bezier(.4,0,.2,1);
  display: none;
}

.element-inspector-label {
  position: absolute;
  top: -1.8rem;
  left: 0;
  background: #22d3ee;
  color: #181A20;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.15rem 0.7rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px #22d3ee33;
  pointer-events: none;
}

.element-inspector-dim {
  position: absolute;
  bottom: -1.8rem;
  left: 0;
  background: #23272F;
  color: #22d3ee;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.15rem 0.7rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px #22d3ee33;
  pointer-events: none;
}

@media (max-width: 600px) {
  .element-inspector-panel {
    min-width: 90vw;
    right: 0.5rem;
    top: 0.5rem;
    left: auto !important;
    top: auto !important;
    bottom: 0.5rem;
  }
  .inspector-textarea {
    font-size: 0.92rem;
    min-height: 100px;
  }
  .inspector-header {
    padding: 0.5rem 1rem;
  }
  .element-inspector-panel > *:not(.inspector-header) {
    padding: 0 1rem;
  }
  .inspector-controls {
    flex-direction: column;
  }
  .inspector-multi-select,
  .inspector-clear-all {
    width: 100%;
    justify-content: center;
  }
}
```

#### `src/index.ts`
```typescript
export { default as ElementInspector } from './ElementInspector';
export type { ElementInspectorProps } from './ElementInspector';
```

#### `rollup.config.js`
```javascript
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/index.js',
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: 'dist/index.esm.js',
      format: 'esm',
      sourcemap: true,
    },
  ],
  plugins: [
    peerDepsExternal(),
    resolve(),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' }),
  ],
  external: ['react', 'react-dom'],
};
```

#### `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": false,
    "jsx": "react-jsx",
    "declaration": true,
    "outDir": "dist"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### Step 5: Build and Publish
```bash
npm run build
npm publish
```

## 📋 Method 2: Copy-Paste (Recommended for Personal Use)

### Step 1: Copy Files
Copy these 2 files from your current project to your new project:

1. `src/components/ElementInspector.jsx`
2. `src/components/element-inspector.css`

### Step 2: Install Dependency
```bash
npm install lucide-react
```

### Step 3: Use in Your Project
```jsx
import ElementInspector from './components/ElementInspector';

function App() {
  return (
    <div>
      <ElementInspector />
      {/* Your app content */}
    </div>
  );
}
```

### File Structure
```
your-new-project/
├── src/
│   ├── components/
│   │   ├── ElementInspector.jsx    ← Copy this
│   │   └── element-inspector.css   ← Copy this
│   └── App.jsx
└── package.json
```

## 🔗 Method 3: GitHub Gist

### Step 1: Create Gist
1. Go to [GitHub Gist](https://gist.github.com/)
2. Create a new gist with both files
3. Make it public or private (your choice)

### Step 2: Download and Use
1. Download the files from your gist
2. Add to your project
3. Install `lucide-react` dependency
4. Import and use

## 💡 Usage Examples

### Basic Usage
```jsx
import ElementInspector from './components/ElementInspector';

function App() {
  return (
    <div>
      <ElementInspector />
      <h1>Your App</h1>
    </div>
  );
}
```

### Development Only
```jsx
function App() {
  return (
    <div>
      {process.env.NODE_ENV === 'development' && <ElementInspector />}
      <h1>Your App</h1>
    </div>
  );
}
```

### Conditional Rendering
```jsx
function App() {
  const [showInspector, setShowInspector] = useState(false);

  return (
    <div>
      {showInspector && <ElementInspector />}
      <button onClick={() => setShowInspector(!showInspector)}>
        Toggle Inspector
      </button>
      <h1>Your App</h1>
    </div>
  );
}
```

## 🎨 How to Use the Enhanced Features

### **1. Draggable Panel**
- **Drag anywhere**: Click and drag the panel to move it around
- **Drag handle**: Use the header area with the move icon for easier dragging
- **Boundary aware**: Panel automatically stays within screen bounds
- **Button protection**: Clicking buttons won't start dragging

### **2. Multi-Element Selection**
- **Toggle modes**: Click "Multi Mode" to switch between single and multi-select
- **Add elements**: Click multiple elements to add them to the selection list
- **Remove elements**: Use × buttons to remove individual elements
- **Clear all**: Use "Clear All" button to remove all selections

### **3. Smart Output Format**
- **Single element**: Shows "I am indicating to this" format
- **Multiple elements**: Shows "I am indicating to this" once, then "AND" for additional elements
- **Real-time updates**: Output updates as you add/remove elements

### **4. Keyboard Shortcuts**
- **ESC**: Stop inspector and exit multi-select mode

## 🎨 Customization Options

### Props (TypeScript Version)
```typescript
interface ElementInspectorProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  theme?: 'dark' | 'light';
  enabled?: boolean;
  onToggle?: (active: boolean) => void;
}
```

### CSS Customization
You can customize the appearance by modifying the CSS classes:

- `.element-inspector-panel` - Main container
- `.inspector-header` - Draggable header
- `.inspector-toggle` - Toggle button
- `.inspector-multi-select` - Multi-select mode button
- `.inspector-textarea` - Output textarea
- `.element-inspector-overlay` - Hover highlight
- `.selected-elements-list` - Multi-select elements list

### Custom Styling Example
```css
/* Custom theme */
.element-inspector-panel.custom-theme {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 2px solid #4f46e5;
  box-shadow: 0 10px 40px rgba(79, 70, 229, 0.3);
}

.inspector-toggle.custom-theme {
  background: #4f46e5;
  color: white;
  border: 1px solid #6366f1;
}
```

## 🔧 Troubleshooting

### Common Issues

#### 1. "lucide-react not found"
```bash
npm install lucide-react
```

#### 2. "Module not found"
Make sure the import path is correct:
```jsx
// Correct
import ElementInspector from './components/ElementInspector';

// Wrong
import ElementInspector from 'ElementInspector';
```

#### 3. CSS not loading
Make sure the CSS file is imported:
```jsx
import './components/element-inspector.css';
```

#### 4. Inspector not working
Check if the component is rendered and not disabled:
```jsx
<ElementInspector enabled={true} />
```

#### 5. Z-index conflicts
If the inspector is behind other elements, increase the z-index in CSS:
```css
.element-inspector-panel {
  z-index: 999999; /* Increase this value */
}
```

#### 6. Dragging not working
Make sure you're not clicking on buttons:
- Click on the header area or empty space to drag
- Buttons are protected from triggering drag

#### 7. Multi-select not working
Check if multi-select mode is activated:
- Click "Multi Mode" button to enable multi-select
- Look for blue button color indicating active state

### Performance Tips

1. **Disable in production:**
```jsx
{process.env.NODE_ENV === 'development' && <ElementInspector />}
```

2. **Conditional rendering:**
```jsx
const [showInspector, setShowInspector] = useState(false);
{showInspector && <ElementInspector />}
```

3. **Use React.memo for optimization:**
```jsx
const ElementInspector = React.memo(function ElementInspector() {
  // component code
});
```

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Rollup Documentation](https://rollupjs.org/)
- [Lucide React Icons](https://lucide.dev/)

## 🤝 Contributing

If you want to improve the ElementInspector:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This tool is for personal use. Feel free to modify and use in your projects.

---

**Happy Inspecting! 🔍** 