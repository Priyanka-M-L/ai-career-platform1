import os
import uuid
import shutil
from fastapi import UploadFile, HTTPException
from typing import Dict, Any

from app.services.ats_service import extract_from_file_bytes

UPLOAD_DIR = "uploads"
ALLOWED_EXTENSIONS = {".pdf", ".docx"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB

# Ensure the local uploads directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)

async def process_resume_upload(file: UploadFile) -> Dict[str, Any]:
    # 1. Validate empty file upload
    if not file or not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded or file is empty")
    
    # 2. Validate file extension
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400, 
            detail="Unsupported file type. Only .pdf and .docx are allowed."
        )
    
    # 3. Read content safely, handling potential upload interruption
    try:
        content = await file.read()
    except Exception:
        raise HTTPException(status_code=500, detail="Upload interrupted while reading file")
    
    file_size = len(content)
    
    # 4. Validate empty file (zero bytes)
    if file_size == 0:
        raise HTTPException(status_code=400, detail="Empty file uploaded")
        
    # 5. Validate file size (max 10MB limit)
    if file_size > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400, 
            detail="File too large. Maximum size is 10MB."
        )
    
    # 6. Handle duplicate file name collision by generating a unique UUID-based name
    unique_filename = f"resume_{uuid.uuid4().hex}{ext}"
    filepath = os.path.join(UPLOAD_DIR, unique_filename)
    
    # 7. Store file in uploads/ folder
    try:
        with open(filepath, "wb") as f:
            f.write(content)
    except IOError:
        raise HTTPException(status_code=500, detail="Upload interrupted or failed to save file to disk")
        
    # 8. PERFORM ATS EXTRACTION
    try:
        ats_data = extract_from_file_bytes(content, file.filename)
    except Exception as e:
        # Prevent upload failure if ATS crashes unexpectedly, return empty parsed data
        print("ATS Parsing Error:", str(e))
        ats_data = {
           "skills": [],
           "projects": [],
           "experience": "Extraction Failed",
           "education": "Not Found",
           "keywords": []
        }

    # 9. Return JSON response format compliant with requirements
    return {
        "success": True,
        "filename": unique_filename,
        "data": ats_data
    }
