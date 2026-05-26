# RAG Chatbot Frontend

A premium, modern React frontend for the Retrieval-Augmented Generation (RAG) PDF Chatbot.

## Features
- 📄 **Drag-and-Drop PDF Upload** with processing status
- 💬 **Real-time Chat Interface** with document isolation
- ✨ **Premium Aesthetic**: Dark theme, glassmorphism, noise texture
- ⚡ **Animations**: Powered by Framer Motion

## Tech Stack
- React + Vite
- Tailwind CSS v3
- Framer Motion
- Lucide React
- Axios
- React Router

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure Environment:
   Copy `.env.example` to `.env` and make sure your FastAPI backend URL is correct.
   ```bash
   VITE_API_BASE_URL=http://localhost:8000
   ```

3. Start Development Server:
   ```bash
   npm run dev
   ```

## Development
- `src/api/api.js`: Axios configuration and API endpoints.
- `src/components/`: Reusable UI components (Sidebar, ChatBubble, etc.).
- `src/pages/`: Main application views.
- `src/hooks/`: Custom React hooks managing state and API interactions.
