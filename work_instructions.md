Work Instructions for SynthIO Code Generator
Overview
Welcome to the SynthIO Code Generator project. Your task is to build a standalone, browser-based application that allows users to create a synthio audio patch using a visual, node-based editor. The application will then generate the corresponding Python code.

While you are an experienced web developer, it's important to familiarize yourself with the core concepts of the synthio library, as this will inform how you translate the visual graph into code. Please take some time to review the official synthio API documentation to understand how its objects (oscillators, filters, envelopes) are instantiated and connected.

Instructions
Step 1: Project Setup
Initialize a new React project using your preferred method (e.g., Vite, Create React App).

Install the core dependencies: react, react-dom.

Set up a basic file structure with a main App.jsx component.

Step 2: Integrate Core Libraries
React Flow: Install react-flow-renderer. This will be the foundation for the node-based editor.

Pyodide: This is crucial for running Python in the browser. You'll need to load Pyodide from a CDN or install it and configure a Web Worker to handle the Python execution, as specified in the document.

Tailwind CSS: For styling, add the Tailwind CSS CDN link to your index.html file. This will allow you to use utility classes directly in your JSX.

Step 3: Build the User Interface
Following the specification, structure the UI with three main, responsive components:

Node Palette (Left Sidebar):

Create a collapsible sidebar component.

Populate it with a list of draggable node types: Sine, Square, Triangle, Sawtooth, Envelope, LowPassFilter, and AudioOut.

Use a drag-and-drop mechanism (e.g., React's drag events) to allow users to add new nodes to the workspace.

Workspace (Center):

This will be the main ReactFlow component.

Configure it to handle the placement of nodes and the creation of edges (connections).

Ensure the workspace is zoomable and pannable.

Code Output Panel (Right Sidebar):

Create a collapsible, read-only text area or code editor component.

This panel will be a real-time output for the generated Python code.

Step 4: Implement Graph Logic and State Management
Set up React's state to manage nodes and edges for the ReactFlow component.

Use the onNodesChange and onEdgesChange event handlers from React Flow to capture all user interactions (adding, moving, and connecting nodes).

Whenever the graph state changes, trigger a function to update the generated code.

Step 5: Develop the Code Generator
This is the most important part of the project.

Create a JavaScript function, for example, generatePythonCode(nodes, edges), that takes the current array of nodes and edges as input.

Inside this function, iterate through the nodes and edges to construct a single string of Python code.

The logic should:

Declare a variable for each node (e.g., oscillator1 = synthio.Sine(...)).

Translate each connection (edge) into a synthio.AudioConnection call or a direct variable assignment.

Ensure the final connections lead to the AudioOut node.

Display this generated string in the Code Output Panel.

Step 6: Create Node Configuration Modals
When a user clicks on a node, a modal or a sidebar panel should appear.

This modal must contain input fields for all configurable parameters of that specific node type (e.g., a number input for the frequency of an oscillator, a range slider for a filter's cutoff).

When the user updates these parameters, update the corresponding node's state in React, which will trigger the code generator to update the output.

Step 7: Final Polish
Add basic error handling for invalid connections. For example, use onConnectStart and onConnectEnd in React Flow to prevent a connection between two incompatible nodes.

Implement the visual theme inspired by Ableton Live. Use a dark background color, a minimalist UI with flat elements, and a contrasting, bright accent color for all interactive components (selected nodes, lines, active buttons). Use a clean, sans-serif font for all text.

Ensure the application is fully responsive and looks good on both desktop and mobile devices.

Step 8: Testing and Validation
This project requires a robust testing strategy to ensure the generated code is valid without connecting to a physical microcontroller unit (MCU). The strategy is broken down into three layers.

1. Frontend Unit Testing

Use a standard testing framework like Jest with React Testing Library.

Objective: To verify that all UI components and user interactions function correctly.

What to Test:

Node drag-and-drop: Does a new node appear on the canvas when dragged from the palette?

Connection logic: Can you create valid connections (e.g., from an Oscillator's output to a Filter's input) and are invalid connections prevented?

Parameter changes: When a user updates a parameter in a node's modal, is the node's internal state updated correctly?

2. Code Generation Logic Testing

The function that converts your graph data into a Python string is a pure JavaScript function. You can test it in isolation to ensure it produces the correct output for a given input.

Objective: To verify that the translation logic from graph data to Python code is correct.

What to Test: Create mock data for simple and complex graphs and assert that your code-generating function produces the expected string.