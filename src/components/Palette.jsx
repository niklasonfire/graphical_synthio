import React, { useState, useRef, useEffect, useCallback } from 'react';

const Palette = ({ nodeTypes, onClear, className, selectedNode, updateNodeParams }) => {
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const paletteRef = useRef(null); // Ref for the entire palette
  const [topPanelHeight, setTopPanelHeight] = useState(0);
  const [bottomPanelHeight, setBottomPanelHeight] = useState(0);
  const [isResizing, setIsResizing] = useState(false);

  useEffect(() => {
    if (paletteRef.current) {
      // Calculate initial heights, accounting for padding and button
      const totalHeight = paletteRef.current.offsetHeight - 80; // Approximate space for padding and button
      setTopPanelHeight(totalHeight * 0.5);
      setBottomPanelHeight(totalHeight * 0.5);
    }
  }, [nodeTypes]);

  const handleMouseDown = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = useCallback((e) => {
    if (!isResizing || !paletteRef.current || !topPanelRef.current || !bottomPanelRef.current) return;

    const paletteRect = paletteRef.current.getBoundingClientRect();
    const newTopPanelHeight = e.clientY - paletteRect.top;
    const totalResizableHeight = paletteRect.height - 80; // Total height minus button and separator

    // Ensure heights are within bounds and sum up correctly
    if (newTopPanelHeight > 50 && (totalResizableHeight - newTopPanelHeight) > 50) { // Minimum height of 50px
      setTopPanelHeight(newTopPanelHeight);
      setBottomPanelHeight(totalResizableHeight - newTopPanelHeight);
    }
  }, [isResizing]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleParamChange = (paramName, value) => {
    if (!selectedNode) return;
    const newParams = { ...selectedNode.data.params };
    const numericValue = parseFloat(value);
    newParams[paramName] = isNaN(numericValue) ? value : numericValue;
    updateNodeParams(selectedNode.id, { ...selectedNode.data, params: newParams });
  };

  return (
    <aside ref={paletteRef} className={`${className} flex flex-col`}>
      <div ref={topPanelRef} style={{ height: topPanelHeight }} className="overflow-y-auto flex-shrink-0 p-4">
        <h2 className="text-lg font-bold mb-4 text-[var(--color-text-primary)]">Nodes</h2>
        <div className="mb-4">
          {Object.keys(nodeTypes).map((type) => (
            <div
              key={type}
              className="palette-node"
              onDragStart={(event) => onDragStart(event, type)}
              draggable
            >
              {type}
            </div>
          ))}
        </div>
      </div>
      <div
        className="h-2 bg-[var(--color-panel-header)] cursor-ns-resize flex-shrink-0"
        onMouseDown={handleMouseDown}
      ></div>
      <div ref={bottomPanelRef} style={{ height: bottomPanelHeight }} className="overflow-y-auto flex-shrink-0 p-4">
        {selectedNode && (
          <div className="rounded-lg bg-[var(--color-surface)] p-4">
            <h3 className="text-lg font-bold mb-4 text-[var(--color-text-primary)]">Configure {selectedNode.data.label}</h3>
            <div>
              {Object.entries(selectedNode.data.params).map(([key, value]) => (
                <div key={key} className="mb-2">
                  <label className="block text-sm font-medium mb-1 text-[var(--color-text-secondary)]">{key}</label>
                  <input 
                    type={typeof value === 'number' ? 'number' : 'text'}
                    className="bg-[var(--color-panel-header)] border border-[var(--color-node-border)] rounded w-full p-1 text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)] focus:ring-1"
                    value={value}
                    onChange={(e) => handleParamChange(key, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      </aside>
  );
};

export default Palette;