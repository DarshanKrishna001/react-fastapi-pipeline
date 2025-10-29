# VectorShift Assessment

A full-stack application for building and managing data processing pipelines with a visual node-based interface.

## 🚀 Features

- **Visual Pipeline Builder**: Drag-and-drop interface for creating data processing workflows
- **Node Types**: Support for various node types including:
  - Input/Output nodes
  - API integration nodes
  - Database nodes
  - LLM processing nodes
  - Data transformation nodes
  - Filter and merge operations
- **Real-time Execution**: Execute pipelines and see results in real-time
- **Modern UI**: Built with React and ReactFlow for an intuitive user experience

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **ReactFlow** - Powerful library for building node-based interfaces
- **Axios** - HTTP client for API communication

### Backend
- **Python 3.11** - Core backend language
- **FastAPI** - Modern, fast web framework for building APIs
- **NetworkX** - Graph processing and DAG management
- **Pydantic** - Data validation and settings management

## 📁 Project Structure

```
vectorshift-assessment/
├── src/                          # Frontend React application
│   ├── components/
│   │   ├── nodes/               # Node components for pipeline building
│   │   └── ui/                  # UI components (toolbar, buttons)
│   ├── services/                # API service layer
│   └── styles/                  # CSS styles
├── backend/                     # Python FastAPI backend
│   ├── app/
│   │   ├── models/             # Data models and schemas
│   │   ├── routes/             # API route handlers
│   │   └── services/           # Business logic services
│   └── venv/                   # Python virtual environment
└── public/                     # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Python 3.11+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd vectorshift-assessment
   ```

2. **Install dependencies**
   ```bash
   npm run setup
   ```
   This will install both frontend and backend dependencies.

3. **Start the development servers**

   **Frontend (React + Vite):**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

   **Backend (FastAPI):**
   ```bash
   npm run backend
   ```
   The backend API will be available at `http://localhost:8000`

### Alternative Manual Setup

If you prefer to set up manually:

**Frontend:**
```bash
npm install
npm run dev
```

**Backend:**
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

## 📖 Usage

1. **Open the application** in your browser at `http://localhost:5173`
2. **Build your pipeline** by dragging nodes from the toolbar onto the canvas
3. **Connect nodes** by dragging from output ports to input ports
4. **Configure nodes** by clicking on them and setting their parameters
5. **Execute the pipeline** using the submit button
6. **View results** in the output nodes

## 🔧 Available Scripts

- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run backend` - Start backend development server
- `npm run setup` - Install all dependencies

## 🧪 Testing

Run the backend tests:
```bash
cd backend
python test_api.py
python test_simple.py
```

## 📝 API Documentation

When the backend is running, visit `http://localhost:8000/docs` for interactive API documentation.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the VectorShift assessment.

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**: Make sure ports 5173 (frontend) and 8000 (backend) are available
2. **Python virtual environment issues**: Ensure you're using Python 3.11+ and recreate the venv if needed
3. **Node modules issues**: Delete `node_modules` and run `npm install` again

### Getting Help

If you encounter any issues, please check the console logs and ensure all dependencies are properly installed.