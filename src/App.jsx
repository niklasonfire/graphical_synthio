import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import ReactFlow, { 
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  addEdge,
  Background,
  Controls 
} from 'reactflow';
import 'reactflow/dist/style.css';

import Palette from './components/Palette';
import CustomNode from './components/CustomNode';
import CodeOutput from './components/CodeOutput';
// import NodeConfigurationModal from './components/NodeConfigurationModal'; // Removed

let id = 0;
const getId = () => `dndnode_${id++}`;

function App() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [nodeDefs, setNodeDefs] = useState({});
  const [selectedNode, setSelectedNode] = useState(null);

  const reactFlowNodeTypes = useMemo(() => ({ custom: CustomNode }), []);
  const proOptions = { hideAttribution: true };

  // Load node definitions
  useEffect(() => {
    const loadNodeDefinitions = async () => {
      const nodeFiles = [
        'sine.json', 'square.json', 'triangle.json', 'sawtooth.json',
        'envelope.json', 'lowpassfilter.json', 'audioout.json', 'lfo.json'
      ];
      try {
        const responses = await Promise.all(
          nodeFiles.map(file => fetch(`/nodes/${file}`).catch(() => null))
        );
        const definitions = await Promise.all(
          responses.filter(res => res).map(res => res.json())
        );
        const types = {};
        definitions.forEach(def => { types[def.type] = def; });
        setNodeDefs(types);
      } catch (error) {
        console.error("Error loading node definitions:", error);
      }
    };
    loadNodeDefinitions();
  }, []);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (typeof type === 'undefined' || !type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({ x: event.clientX, y: event.clientY });
      const definition = nodeDefs[type];
      const newNode = {
        id: getId(),
        type: 'custom',
        position,
        data: { 
          label: `${type}`,
          type: type, 
          params: JSON.parse(JSON.stringify(definition.params)),
          inputs: definition.inputs,
          outputs: definition.outputs,
        },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, nodeDefs, setNodes]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const updateNodeParams = useCallback((nodeId, newParams) => {
    setNodes((nds) => 
      nds.map((node) => {
        if (node.id === nodeId) {
          const updatedData = { ...node.data, params: newParams };
          return { ...node, data: updatedData };
        }
        return node;
      })
    );
  }, [setNodes]);

  const clearGraph = useCallback(() => {
    setNodes([]);
    setEdges([]);
  }, [setNodes, setEdges]);

  // Generate Python code
  const pythonCode = useMemo(() => {
    let code = '';
    const nodeVars = {};
    const imports = new Set(['board', 'synthio']);
    let audioOutNode = null;

    // Determine imports and find AudioOut node
    nodes.forEach(node => {
      if (node.data.type === 'AudioOut') {
        imports.add('audiopwmio'); // Assuming PWMAudioOut for now
        audioOutNode = node;
      }
      // Add other imports based on node types if needed (e.g., audiomixer, ulab.numpy)
    });

    // Generate imports
    imports.forEach(imp => {
      code += `import ${imp}\n`;
    });
    code += '\n';

    // Audio Output Setup
    if (audioOutNode) {
      const pin = audioOutNode.data.params.pin || 'board.GP0'; // Default pin if not set
      code += `audio = audiopwmio.PWMAudioOut(${pin})\n`;
      code += `synth = synthio.Synthesizer(sample_rate=22050)\n`; // Sample rate hardcoded for now
      code += `audio.play(synth)\n\n`;
    } else {
      code += '# WARNING: No AudioOut node is connected. Audio output will not be set up.\n\n';
    }

    // Node Instantiation
    nodes.forEach(node => {
      const varName = `${node.data.type.toLowerCase()}_${node.id}`;
      nodeVars[node.id] = varName;
      let params = '';
      if (node.data.params) {
        params = Object.entries(node.data.params).map(([key, value]) => {
          const val = typeof value === 'string' && !value.startsWith('board.') ? `"${value}"` : value;
          return `${key}=${val}`;
        }).join(', ');
      }
      code += `${varName} = synthio.${node.data.type}(${params})\n`;
    });

    code += '\n';

    // Connections
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.source);
      const toNode = nodes.find(n => n.id === edge.target);
      const fromVar = nodeVars[edge.source];
      const toVar = nodeVars[edge.target];

      if (toNode.data.type === 'AudioOut') {
        code += `board.SYNTHIO.voice[0] = ${fromVar}\n`;
      } else {
        // Generic in_source for now
        code += `${toVar}.in_source = ${fromVar}\n`;
      }
    });

    code += '\n# Main loop (if applicable) - not generated by UI yet\n';

    return code;
  }, [nodes, edges]);

  return (
    <div className="flex h-screen font-sans bg-[var(--color-background)]">
      <ReactFlowProvider>
        <Palette 
          nodeTypes={nodeDefs} 
          onClear={clearGraph} 
          className="w-64 p-4 bg-[var(--color-surface)]"
          selectedNode={selectedNode}
          updateNodeParams={updateNodeParams}
        />
        <main className="flex-1 relative p-4" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            nodeTypes={reactFlowNodeTypes}
            fitView
            proOptions={proOptions}
          >
            <Background />
            <Controls />
            <button 
              onClick={clearGraph}
              className="absolute bottom-4 right-4 bg-[var(--color-panel-header)] hover:bg-[var(--color-accent)] text-[var(--color-text-primary)] font-bold py-2 px-4 rounded text-sm"
            >
              Clear Graph
            </button>
          </ReactFlow>
        </main>
        <CodeOutput code={pythonCode} className="w-64 p-4 bg-[var(--color-surface)]" />
        {/* NodeConfigurationModal Removed */}
      </ReactFlowProvider>
    </div>
  );
}

export default App;