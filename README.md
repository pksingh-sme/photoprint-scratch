# Photo PrintQ Editor

A full-featured photo editor application built with React, TypeScript, and TailwindCSS. This application allows users to create photo books, calendars, cards, and other photo-based products with a rich editing experience.

## Features

- **Drag-and-Drop Interface**: Intuitive drag-and-drop for placing images and text
- **Multi-Page Editing**: Create and manage multiple pages in your project
- **Rich Text Editing**: Format text with various fonts, sizes, and styles
- **Image Manipulation**: Resize, rotate, crop, and flip images
- **Template System**: Apply professionally designed templates to your projects
- **AWS S3 Integration**: Upload and store images directly to AWS S3
- **Undo/Redo**: Full undo/redo stack for editing operations
- **Keyboard Shortcuts**: Productivity-enhancing keyboard shortcuts
- **Light/Dark Mode**: Toggle between light and dark themes

## Tech Stack

- **Frontend**: React 18, TypeScript, TailwindCSS
- **State Management**: Zustand
- **Graphics**: Konva.js (react-konva)
- **Drag and Drop**: React DnD
- **Routing**: React Router
- **HTTP Client**: Axios
- **Cloud Storage**: AWS S3 SDK v3
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- AWS account with S3 bucket configured

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following variables:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   VITE_AWS_REGION=us-east-1
   VITE_AWS_ACCESS_KEY_ID=your-access-key-id
   VITE_AWS_SECRET_ACCESS_KEY=your-secret-access-key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/     # React components
├── contexts/       # React contexts (theme, etc.)
├── services/       # API and AWS services
├── store/          # Zustand store
├── utils/          # Utility functions
└── App.tsx         # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.