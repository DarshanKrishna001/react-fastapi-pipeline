# VectorShift Pipeline Backend

## Setup

1. Create virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the server:

```bash
uvicorn app.main:app --reload
```

The API will be available at http://localhost:8000

## API Documentation

Once the server is running, visit:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Endpoints

- `GET /` - Root endpoint
- `GET /health` - Health check
- `POST /pipelines/parse` - Parse pipeline and check if it's a DAG
- `POST /pipelines/analyze` - Get detailed pipeline analysis

# VectorShift Frontend Assessment

A pipeline builder application with drag-and-drop node interface built with React and FastAPI.

## Features

✅ **Part 1: Node Abstraction** - BaseNode component for easy node creation  
✅ **Part 2: Styling** - Modern, gradient-based UI design  
✅ **Part 3: Text Node Logic** - Dynamic resizing and variable handles  
✅ **Part 4: Backend Integration** - DAG validation with FastAPI

## Project Structure

```
vectorshift-assessment/
├── src/                    # Frontend source files
│   ├── components/
│   │   ├── nodes/         # All node components
│   │   └── ui/            # UI components
│   ├── services/          # API services
│   └── styles/            # CSS files
├── backend/               # FastAPI backend
│   └── app/
│       ├── models/        # Pydantic models
│       ├── routes/        # API routes
│       └── services/      # Business logic
└── public/                # Static assets
```

## Installation

### Frontend

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will run on http://localhost:3000

### Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn app.main:app --reload
```

The backend will run on http://localhost:8000

## Usage

1. Start both frontend and backend servers
2. Click on node buttons in the toolbar to add nodes to the canvas
3. Drag nodes to position them
4. Connect nodes by dragging from one handle to another
5. Configure node settings in the node body
6. Click "Submit Pipeline" to analyze the pipeline

## Node Types

- **Input** 📥 - Pipeline input
- **Output** 📤 - Pipeline output
- **LLM** 🤖 - Language model integration
- **Text** 📝 - Text with variable substitution
- **Transform** 🔄 - Data transformation
- **Filter** 🔍 - Conditional filtering
- **API** 🌐 - API calls
- **Database** 🗄️ - Database operations
- **Merge** 🔀 - Merge multiple inputs

## Text Node Variables

The Text node supports variable substitution using double curly brackets:

```
Hello {{name}}, welcome to {{location}}!
```

This will create two input handles: `name` and `location`

## Technologies Used

**Frontend:**

- React 18
- ReactFlow (node-based UI)
- Axios (HTTP client)
- Vite (build tool)

**Backend:**

- FastAPI
- NetworkX (graph algorithms)
- Pydantic (data validation)
- Uvicorn (ASGI server)

## License

MIT
