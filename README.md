# NodeFlow

A modern visual workflow builder for creating, connecting, and analyzing node-based workflows.

NodeFlow provides a visual canvas where users can build workflows by combining different types of nodes and connecting them together. It is designed with a reusable node architecture, dynamic text processing, and backend-powered workflow analysis.

## ✨ Features

* Visual node-based workflow editor
* Drag-and-drop node creation
* Connect nodes through input/output handles
* Reusable node architecture
* 9 built-in node types
* Dynamic Text node sizing
* `{{variable}}` detection
* Automatic handles for text variables
* Duplicate and invalid variable handling
* Workflow validation
* Node and connection statistics
* DAG detection
* Interactive pipeline analysis
* Selection feedback and deletion of selected nodes
* Responsive and modern UI

## 🧩 Node Types

NodeFlow currently includes:

* **Input** — workflow entry point
* **Output** — workflow result
* **LLM** — AI response generation
* **Text** — dynamic text templates with variables
* **API Request** — external API requests
* **Math** — numerical operations
* **Filter** — collection filtering
* **Image** — image generation workflows
* **Delay** — workflow timing control

## 🛠️ Tech Stack

### Frontend

* React
* JavaScript
* React Flow
* Zustand
* CSS

### Backend

* Python
* FastAPI
* Uvicorn

## 🏗️ Architecture

NodeFlow uses a reusable `BaseNode` abstraction to provide a consistent structure across different node types.

Each node can define its own:

* Title
* Description
* Icon
* Content
* Input/output handles
* Configuration fields
* Footer
* Styling

This makes the system extensible and allows new node types to be added without duplicating the underlying node structure.

```text
                    ┌─────────────┐
                    │   Input     │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │     LLM     │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Output    │
                    └─────────────┘
```

## 📝 Dynamic Text Node

The Text node supports variables using double curly brackets.

For example:

```text
Hello {{name}}, your age is {{age}}.
```

NodeFlow automatically detects the variables and creates corresponding input handles:

```text
○ name

○ age
```

Variables are updated dynamically as the user edits the text.

Only valid JavaScript identifiers are treated as variables, and duplicate variables create only one handle.

The Text node also dynamically adjusts its dimensions based on its content.

## 🔗 Workflow Analysis

NodeFlow sends the current workflow to the FastAPI backend for analysis.

The frontend sends:

```json
{
  "nodes": [],
  "edges": []
}
```

The backend returns:

```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

The result is displayed directly in the workflow interface.

## 📊 DAG Detection

NodeFlow analyzes the workflow graph to determine whether it is a **Directed Acyclic Graph (DAG)**.

For example:

```text
Input → LLM → Output
```

is a valid DAG.

A workflow containing a cycle:

```text
A → B → C
↑       │
└───────┘
```

is not a DAG.

The backend uses topological sorting to perform this validation.

## 📁 Project Structure

```text
NodeFlow/
│
├── frontend/
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── baseNode.js
│   │   │   ├── inputNode.js
│   │   │   ├── outputNode.js
│   │   │   ├── llmNode.js
│   │   │   ├── textNode.js
│   │   │   └── utilityNodes.js
│   │   │
│   │   ├── submit.js
│   │   ├── store.js
│   │   ├── ui.js
│   │   └── index.css
│   │
│   └── package.json
│
└── backend/
    ├── main.py
    └── requirements.txt
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* Python 3
* pip

### Clone the repository

```bash
git clone <repository-url>
cd NodeFlow
```

### Start the backend

```bash
cd backend
python3 -m pip install -r requirements.txt
python3 -m uvicorn main:app --reload
```

The API will be available at:

```text
http://localhost:8000
```

Interactive API documentation:

```text
http://localhost:8000/docs
```

### Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The application will be available at:

```text
http://localhost:3000
```

To point the frontend at a different API, create `frontend/.env.local` from
`frontend/.env.example` and set `REACT_APP_API_URL` before running or building
the app.

## 🗑️ Deleting Nodes

Click a node to select it. Selected nodes have a purple outline and check badge.
Use **Delete selected** in the bottom bar (or press Backspace) to remove the
selected node and any connections attached to it.

## 🏭 Production Build

To create an optimized production build:

```bash
cd frontend
npm run build
```

The production files will be generated inside:

```text
frontend/build/
```

## ☁️ Deployment

NodeFlow is designed to be deployed as a Vercel frontend and a separate FastAPI
backend. The backend must be deployed first so its public URL can be used by the
frontend build.

### 1. Deploy the FastAPI backend on Render

1. Push this project to GitHub.
2. In Render, choose **New → Web Service** and select the repository.
3. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Root Directory | `backend` |
   | Runtime | `Python 3` |
   | Build Command | `pip install -r requirements.txt` |
   | Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

4. Create the service and copy its URL, for example
   `https://nodeflow-api.onrender.com`.
5. After the Vercel frontend is deployed, add this Render environment variable
   and redeploy the backend:

   ```text
   FRONTEND_ORIGINS=https://your-project.vercel.app
   ```

   For multiple approved origins, separate them with commas.

### 2. Deploy the frontend on Vercel

1. In Vercel, choose **Add New → Project** and import the same GitHub repository.
2. Set **Root Directory** to `frontend`. Vercel detects Create React App and uses
   `npm run build` with `build` as the output directory.
3. Under **Environment Variables**, add:

   ```text
   REACT_APP_API_URL=https://nodeflow-api.onrender.com
   ```

   Replace the example URL with the Render URL from step 1. Apply it to
   Production and Preview as needed.
4. Deploy. Copy the Vercel URL and use it as `FRONTEND_ORIGINS` on Render.
5. Open the deployed site, create a small pipeline, and click **Analyze pipeline**.

Vercel’s Create React App guide and Render’s FastAPI guide provide the platform
specific screens and settings: https://vercel.com/docs/frameworks/frontend/create-react-app
and https://render.com/docs/deploy-fastapi.

## 🔮 Future Improvements

Potential future additions include:

* Workflow persistence
* User authentication
* Workflow templates
* Undo/redo
* Keyboard shortcuts
* Node search and filtering
* Custom node creation
* Workflow execution
* Real LLM integrations
* API credential management
* Workflow sharing and collaboration

---

**NodeFlow** — Build workflows visually. Connect ideas. Analyze pipelines.
