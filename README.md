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

### Frontend

- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Recoil** for state management
- **React Router** for navigation
- **react-pdf** for PDF rendering
- **Axios** for API communication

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

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### PDF Management

- `POST /api/pdf/upload` - Upload PDF file (protected)
- `GET /api/pdf/list` - Get user's PDF list (protected)
- `GET /api/pdf/:uuid` - Get specific PDF details (protected)
- `PUT /api/pdf/:uuid` - Update PDF metadata (protected)
- `DELETE /api/pdf/:uuid` - Delete PDF file (protected)

### Highlights

- `POST /api/highlights` - Create new highlight (protected)
- `GET /api/highlights/pdf/:pdfUuid` - Get highlights for PDF (protected)
- `GET /api/highlights/:id` - Get specific highlight (protected)
- `PUT /api/highlights/:id` - Update highlight (protected)
- `DELETE /api/highlights/:id` - Delete highlight (protected)

## Usage

1. **Register/Login**: Create an account or sign in with existing credentials
2. **Upload PDF**: Use the upload button or drag-and-drop to add PDF files
3. **View PDF**: Click on any PDF in your library to open it in the viewer
4. **Highlight Text**: Select text in the PDF and click "Highlight" to create annotations
5. **Manage PDFs**: Rename or delete PDFs using the action buttons
6. **Persistent Annotations**: Highlights are automatically saved and restored when reopening PDFs

## License

This project is licensed under the MIT License - see the `LICENSE` file for details.
