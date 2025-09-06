import { memo } from 'react';

const NodeConfigurationModal = ({ node, onUpdate, onClose }) => {
  if (!node) return null;

  const handleParamChange = (paramName, value) => {
    const newParams = { ...node.data.params };
    const numericValue = parseFloat(value);
    newParams[paramName] = isNaN(numericValue) ? value : numericValue;
    onUpdate(node.id, { ...node.data, params: newParams });
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      onClick={onClose} // Close on backdrop click
    >
      <div 
        className="bg-[var(--color-surface)] rounded-lg p-6 w-1/3 text-[var(--color-text-primary)]"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Configure {node.data.label}</h2>
          <button onClick={onClose} className="text-[var(--color-text-primary)] text-2xl">&times;</button>
        </div>
        <div>
          {Object.entries(node.data.params).map(([key, value]) => (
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
    </div>
  );
};

export default memo(NodeConfigurationModal);
