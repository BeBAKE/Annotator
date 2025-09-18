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

### Backend

- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **MongoDB** with **Mongoose** for data persistence
- **JWT** for authentication
- **Multer** for file uploads
- **bcryptjs** for password hashing
- **UUID** for unique file identification

## Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (running locally or MongoDB Atlas)
- **npm** or **yarn**

### Backend Setup

1. **Navigate to the backend directory:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   ```bash
   cp env.example .env
   ```

   Edit the `.env` file with your configuration:

4. **Start MongoDB** (if running locally):

   ```bash
   # On macOS with Homebrew
   brew services start mongodb-community

   # On Ubuntu/Debian
   sudo systemctl start mongod

   # On Windows
   net start MongoDB
   ```

5. **Build and start the backend:**

   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm run build
   npm start
   ```

   The backend will be available at `http://localhost:5500`
