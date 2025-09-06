Software Specification: SynthIO Code Generator
1. Introduction
This document specifies the requirements for a standalone, web-based application that acts as a visual code generator for the Python synthio library. The application will allow users to visually connect modular audio components (nodes) in a graph-like interface. The connections between these nodes will define the signal flow, and the application will dynamically generate the corresponding, runnable Python code for the synthio library.

The application will run entirely in the browser, with no server-side component for core functionality.

2. Technical Stack
Frontend Framework: React

Graphing Library: React Flow

Python in Browser: Pyodide

Styling: Tailwind CSS (via CDN)

UI Components: Shadcn UI or equivalent for buttons, dropdowns, and dialogs.

3. Core Features
3.1. User Interface (UI)
The UI will consist of three main areas:

Node Palette (Sidebar): A collapsible sidebar on the left side of the screen containing a list of available synthio components (nodes).

Workspace (Main Area): The central canvas where users can drag, drop, connect, and configure nodes.

Code Output Panel (Sidebar): A collapsible sidebar on the right side showing the live-generated Python code. This panel will be read-only.

3.2. Node Palette (Sidebar)
The node palette will be organized by category and will include the following nodes as a minimum viable product (MVP):

Oscillators:

SynthIO.Square

SynthIO.Triangle

SynthIO.Sawtooth

SynthIO.Sine

Envelopes:

SynthIO.Envelope

Filters:

SynthIO.LowPassFilter

Outputs:

SynthIO.AudioOut (This node should be the final destination for all audio signals.)

Users must be able to drag a node from the palette and drop it onto the workspace.

3.3. Workspace Functionality
Node Management:

Add Nodes: Drag a node from the palette to the workspace.

Select Nodes: Click a node to select it.

Delete Nodes: Press the "Delete" or "Backspace" key to remove a selected node.

Move Nodes: Drag a node to a new position on the canvas.

Connecting Nodes:

Users can create a connection by dragging a line from the output handle of one node to the input handle of another.

Each node will have specific input and output handles (e.g., an oscillator has a single output, a filter has an input and an output).

The application should enforce valid connections (e.g., an audio signal can only connect to an audio input). Invalid connections will be prevented or highlighted with a visual cue.

Node Configuration:

When a node is selected, a context-sensitive panel or modal will appear, allowing the user to configure its parameters (e.g., frequency for an oscillator, attack/decay for an envelope). These configurations will directly influence the generated Python code.

3.4. Code Generation
Real-time Generation: The Python code will be generated dynamically and in real-time as the user adds, connects, and configures nodes.

Code Structure:

The generated code must be a complete, runnable Python script.

It must include all necessary imports from synthio and any other required libraries.

Connections will be translated into variable assignments and function calls in the Python script.

The script should initialize the audio output and begin the signal processing chain.

Comments will be included in the generated code to explain the purpose of each section (e.g., // Initialize oscillator, // Connect oscillator to filter).

3.5. Application Logic (Using Pyodide)
Event Handling: The application will listen for events in the React Flow graph (e.g., onNodesChange, onEdgesChange).

Data Serialization: On each change, the application will serialize the current graph state (nodes and edges) into a JSON object.

Code Translation: A JavaScript function will translate this JSON graph object into a string of Python code. This function will be the core of the application's logic.

Execution in Pyodide: The generated Python code string will be passed to a Pyodide instance running in a Web Worker. This worker will "execute" the code to verify its structure and can be used for future features like live audio preview.

Display: The generated Python code string will be displayed in the code output panel.

4. User Experience (UX)
Visual Theme (Ableton Live-inspired): The application's visual design will be inspired by the clean, modern aesthetic of Ableton Live. The theme will be based on a dark gray background (#282828), with high-contrast, bright accent colors for interactive elements like selected nodes, handles, and connections. The design should be minimalist, with clear, flat UI elements and sans-serif typography.

Intuitive Design: The UI must be clean and intuitive, following established design patterns for node-based editors.

Error Handling: The application will provide clear feedback to the user when an invalid action is performed (e.g., attempting to connect incompatible nodes).

Responsiveness: The layout should be fully responsive to accommodate various screen sizes.

Instructions: A simple "Getting Started" guide will be available to help new users understand the basic workflow.

5. Testing and Validation
Development will follow a robust testing strategy to ensure the generated code is valid before ever reaching a physical device. This approach focuses on three distinct layers of testing.

Frontend Unit Testing: Standard unit tests using a framework like Jest and React Testing Library will validate that all UI components and user interactions (drag-and-drop, connection logic, parameter updates) function as expected.

Code Generation Logic Testing: The pure JavaScript function that translates the graph data into a Python code string will be tested independently. This ensures the translation logic is correct without the overhead of a Pyodide instance.

Static Code Analysis with Pyodide: This is the most critical validation step. The generated Python code will be executed within a Pyodide Web Worker. To simulate the CircuitPython environment without an actual MCU, a mock synthio library will be used. This allows the Python interpreter to check for syntax errors and validate that all function calls and object instantiations are correct, as if they were running on the hardware. Any syntax or logical errors will be caught and reported.