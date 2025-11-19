# File Metadata Microservice

## Overview
This is a freeCodeCamp API project - a File Metadata Microservice that allows users to upload files and receive metadata information (name, type, and size) in JSON format.

## Recent Changes (November 19, 2025)
- Imported from GitHub and configured for Replit environment
- Installed multer package for file upload handling
- Implemented `/api/fileanalyse` endpoint to handle file uploads and return metadata
- Configured server to run on port 5000 with host 0.0.0.0 for Replit compatibility
- Added uploads/ directory to .gitignore
- Set up workflow for running the application

## Project Architecture
- **Backend Framework**: Express.js (Node.js)
- **File Upload Middleware**: Multer
- **Port Configuration**: 5000 (configurable via PORT environment variable)
- **Host**: 0.0.0.0 (required for Replit proxy compatibility)

### Project Structure
```
├── public/
│   └── style.css          # Styling for the frontend
├── views/
│   └── index.html         # Main HTML page with file upload form
├── index.js               # Main server file with API endpoints
├── package.json           # Node.js dependencies and scripts
└── uploads/               # Temporary storage for uploaded files
```

### API Endpoints
- `GET /` - Serves the main HTML page with file upload form
- `POST /api/fileanalyse` - Accepts file uploads and returns JSON with metadata:
  - `name`: Original filename
  - `type`: MIME type
  - `size`: File size in bytes

## Dependencies
- express: Web framework
- cors: CORS middleware
- dotenv: Environment variable management
- multer: File upload handling

## Running the Application
The application starts with `npm start` and listens on port 5000.
