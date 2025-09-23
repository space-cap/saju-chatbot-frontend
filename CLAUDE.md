# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (runs TypeScript compilation then Vite build)
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally

## Architecture

This is a React + TypeScript + Vite frontend for a Korean fortune-telling (사주) chatbot application. The app communicates with a backend server running on `localhost:8000`.

### Key Components

- **SajuChat** (`src/components/SajuChat.tsx`) - Main chat interface component that manages conversation state, server connectivity, and user interactions
- **ChatMessage** (`src/components/ChatMessage.tsx`) - Individual message display component
- **ChatInput** (`src/components/ChatInput.tsx`) - Message input interface
- **SajuChatService** (`src/services/api.ts`) - API service layer for backend communication

### State Management

The app uses React hooks for state management:
- Session and user IDs are generated automatically
- Messages are stored in component state as `ChatMessage[]`
- Server connectivity status is tracked and displayed to users

### Styling

Uses styled-components for CSS-in-JS styling with a Korean-friendly design including:
- Custom fonts for Korean text (`Malgun Gothic`, `Apple SD Gothic Neo`, `Noto Sans KR`)
- Gradient headers and responsive design
- Loading animations and error states

### API Integration

- Backend expected at `http://localhost:8000`
- Endpoints: `/chat/` for messages, `/health` for connectivity checks
- 30-second timeout for API calls (fortune-telling analysis can be slow)
- UTF-8 encoding support for Korean text
- Error handling with user-friendly Korean messages

### Development Notes

- Korean text is used throughout the UI
- Server connectivity is checked on app load
- Example questions help users get started with the chatbot
- Real-time loading states and error feedback for better UX