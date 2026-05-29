from pydantic import BaseModel, Field
from typing import Optional
from datetime import date
from enum import Enum


class ApplicationStatus(str, Enum):
    SAVED = "saved"
    APPLIED = "applied"
    PHONE_SCREEN = "phone_screen"
    INTERVIEW = "interview"
    OFFER = "offer"
    REJECTED = "rejected"
    WITHDRAWN = "withdrawn"


class ApplicationCreate(BaseModel):
    company: str
    role: str
    status: ApplicationStatus = ApplicationStatus.SAVED
    applied_date: Optional[str] = None
    deadline: Optional[str] = None
    location: Optional[str] = None
    salary_range: Optional[str] = None
    job_link: Optional[str] = None
    notes: Optional[str] = None
    contact_name: Optional[str] = None
    contact_email: Optional[str] = None


class ApplicationUpdate(BaseModel):
    company: Optional[str] = None
    role: Optional[str] = None
    status: Optional[ApplicationStatus] = None
    applied_date: Optional[str] = None
    deadline: Optional[str] = None
    location: Optional[str] = None
    salary_range: Optional[str] = None
    job_link: Optional[str] = None
    notes: Optional[str] = None
    contact_name: Optional[str] = None
    contact_email: Optional[str] = None


class ApplicationResponse(BaseModel):
    id: str
    company: str
    role: str
    status: ApplicationStatus
    applied_date: Optional[str] = None
    deadline: Optional[str] = None
    location: Optional[str] = None
    salary_range: Optional[str] = None
    job_link: Optional[str] = None
    notes: Optional[str] = None
    contact_name: Optional[str] = None
    contact_email: Optional[str] = None
    created_at: Optional[str] = None
    updated_at: Optional[str] = None
