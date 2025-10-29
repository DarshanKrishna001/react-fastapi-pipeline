from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.pipeline import router as pipeline_router
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="VectorShift Pipeline API",
    description="Backend API for VectorShift Pipeline Assessment",
    version="1.0.0"
)

# CORS middleware - Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(pipeline_router, prefix="/pipelines", tags=["pipelines"])

@app.get("/")
async def root():
    logger.info("Root endpoint called")
    return {
        "message": "VectorShift Pipeline API",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    logger.info("Health check endpoint called")
    return {"status": "healthy"}

@app.on_event("startup")
async def startup_event():
    logger.info("Application starting up...")

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("Application shutting down...")