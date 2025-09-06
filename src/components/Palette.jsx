import React from 'react';

const Palette = ({ nodeTypes, onClear, className }) => {

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className={`${className} flex flex-col justify-between`}>
      <div>
        <h2 className="text-lg font-bold mb-4 text-[var(--color-text-primary)]">Nodes</h2>
        <div className="overflow-y-auto">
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