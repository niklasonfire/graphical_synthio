# Project: Visual SynthIO Code Generator

This project is a standalone, web-based application for visually generating Python code for the `synthio` library. Users can create an audio synthesis patch by dragging, dropping, and connecting nodes in a graph editor. The application then generates the corresponding Python code in real-time.

## Tech Stack

*   **Frontend:** The project is specified to use React, but for simplicity and to focus on core logic, the initial implementation will use plain JavaScript (ES6+).
*   **Graphing:** The specification mentions React Flow. A vanilla JavaScript equivalent or a custom implementation will be used.
*   **Python in Browser:** Pyodide is used to validate the generated Python code against a mock `synthio` library.
*   **Styling:** Tailwind CSS (via CDN) is used for styling, with a dark, Ableton Live-inspired theme.

## Key Files

*   `index.html`: The main entry point and structure of the web application.
*   `app.js`: Contains the core application logic, including UI management, graph state, code generation, and Pyodide integration.
*   `style.css`: Contains custom styles to achieve the desired visual theme.
*   `software_specification.md`: The detailed functional and technical specification for the project.
*   `work_instructions.md`: Step-by-step instructions for building the application.
*   `synthio_mock.py`: A mock version of the `synthio` Python library used for in-browser code validation.

## Running the Application

1.  **No build step is required.**
2.  Serve the project directory using a simple local web server. For example, using Python:
    ```bash
    python -m http.server
    ```
3.  Open a web browser and navigate to the local server's address (e.g., `http://localhost:8000`).

## Development Conventions

*   The application logic resides in `app.js`.
*   UI is defined in `index.html` and styled with Tailwind CSS utility classes and custom styles in `style.css`.
*   Code generation is handled by a `generatePythonCode` function that translates the graph state (nodes and edges) into a Python script.
*   Code validation is performed in a Web Worker using Pyodide to prevent blocking the main UI thread.
