import { memo } from 'react';
import { Handle, Position } from 'reactflow';

const CustomNode = ({ data }) => {
  return (
    <div className="node">
      <div className="node-title">{data.label}</div>
      <div className="node-io">
        {/* Inputs */}
        <div>
          {data.inputs && data.inputs.map((input, index) => (
            <Handle 
              key={`in-${input}-${index}`}
              type="target" 
              position={Position.Left} 
              id={input}
              style={{ top: `${(index + 1) * 25}px` }}
            />
          ))}
        </div>
        {/* Outputs */}
        <div>
          {data.outputs && data.outputs.map((output, index) => (
            <Handle 
              key={`out-${output}-${index}`}
              type="source" 
              position={Position.Right} 
              id={output}
              style={{ top: `${(index + 1) * 25}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default memo(CustomNode);