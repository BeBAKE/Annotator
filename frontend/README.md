# PDF Annotator

A full-stack PDF annotation application that allows users to upload, view, and annotate PDF documents with persistent highlighting functionality.

## Features

### Core Functionality

- **User Authentication**: Secure registration and login with JWT tokens
- **PDF Upload**: Upload PDF files with drag-and-drop support (up to 50MB)
- **PDF Viewer**: In-browser PDF viewing with pagination and zoom controls
- **Text Highlighting**: Select and highlight text across any page in the PDF
- **Persistent Highlights**: Highlights are saved to the database and restored when reopening PDFs
- **PDF Library**: Dashboard showing all uploaded PDFs with management options
- **User Isolation**: Each user can only access their own PDFs and highlights

## Tech Stack

### Frontend

- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Recoil** for state management
- **React Router** for navigation
- **react-pdf** for PDF rendering
- **Axios** for API communication

### Frontend Setup

1. **Navigate to the frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create environment file:**

   ```bash
   echo "VITE_API_URL=http://localhost:5000/api" > .env
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`
