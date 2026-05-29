from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.application_routes import router as application_router

app = FastAPI(
    title="Job Application Tracker API",
    description="Track and manage your job applications",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(application_router, prefix="/api/applications", tags=["Applications"])

@app.get("/")
def root():
    return {"message": "Job Application Tracker API is running"}

@app.get("/health")
def health():
    return {"status": "ok"}
