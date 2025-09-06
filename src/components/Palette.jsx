import React from 'react';

const Palette = ({ nodeTypes, onClear, className, selectedNode, updateNodeParams }) => {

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
    <aside className={`${className} flex flex-col justify-between`}>
      <div>
        <h2 className="text-lg font-bold mb-4 text-[var(--color-text-primary)]">Nodes</h2>
        <div className="overflow-y-auto mb-4">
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

        {selectedNode && (
          <div className="mt-4 p-4 rounded-lg bg-[var(--color-surface)]">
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
      <div>
        <button 
          onClick={onClear}
          className="w-full bg-[var(--color-panel-header)] hover:bg-[var(--color-accent)] text-[var(--color-text-primary)] font-bold py-2 px-4 rounded text-sm mt-4"
        >
          Clear Graph
        </button>
      </div>
    </aside>
  );
};

export default Palette;