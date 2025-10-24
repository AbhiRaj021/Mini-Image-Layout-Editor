# Mini Image Layout Editor

A simple, web-based image and shape layout editor built with Next.js, Redux, and Konva.js. This application provides a canvas where users can add, arrange, resize, and rotate rectangles and images. The state is automatically saved to local storage, so your work is preserved between sessions.

!Screenshot of the Mini Image Layout Editor
*(Note: You can replace `screenshot.png` with an actual screenshot of your application.)*

## Features

- **Dynamic Canvas**: Add, move, resize, and rotate rectangles and images.
- **Object Manipulation**: Select objects to transform them or delete them using the `Delete` or `Backspace` key.
- **Toolbar**: A clean toolbar to add new elements and manage history.
- **Undo/Redo**: Full history support for all canvas actions.
- **State Persistence**: Your layout is automatically saved to the browser's local storage and restored on page refresh.
- **Element List**: A sidebar that lists all elements on the canvas for easy tracking.

## Tech Stack

- **Framework**: Next.js (with App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Canvas Library**: Konva.js & react-konva
- **Styling**: Tailwind CSS

## Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

- Node.js (v18.x or later)
- npm, yarn, or pnpm

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/mini-image-layout-editor.git
    cd mini-image-layout-editor
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open http://localhost:3000 with your browser to see the result.

## State Management

This project uses **Redux Toolkit** for a centralized and predictable state container. The state is primarily divided into two slices:

-   **`canvasSlice`**: Manages the state of all elements on the canvas, including their properties (position, size, rotation) and which element is currently selected.
-   **`historySlice`**: Manages the undo/redo history. It keeps track of past and future states of the canvas elements.

A custom hook, **`useCanvasHistory`**, acts as the brain for connecting the UI, Redux state, and browser storage. It listens for changes in the canvas elements and:
1.  Dispatches actions to save the new state to the history stack.
2.  Saves the current canvas state to `localStorage`.
3.  On initial load, it reads from `localStorage` to restore the previous session.
4.  Provides handlers for undo and redo operations.

## Assumptions & Extra Features

### Assumptions
-   The application is designed for modern browsers that support the `localStorage` API and `Konva.js`.
-   The primary use case is simple arrangement of shapes and images, not advanced graphical editing.

### Extra Features Implemented
-   **Full Undo/Redo**: The history stack captures changes to element properties, additions, and deletions.
-   **Local Storage Persistence**: The entire canvas state, including all elements and their properties, is saved, ensuring no work is lost on refresh.
-   **Keyboard Shortcuts**: Use the `Delete` or `Backspace` key to remove a selected element.
-   **Clear UI**: A clean, component-based UI separates the toolbar, sidebar, and canvas for a good user experience.

## File Structure Overview

```
mini-image-layout-editor/
├── app/                # Next.js App Router pages and layout
├── components/         # React components (Canvas, Sidebar, Toolbar)
├── hooks/              # Custom React hooks (useCanvasHistory)
├── public/             # Static assets
├── services/
│   └── slices/         # Redux Toolkit slices (canvasSlice, historySlice)
├── store/              # Redux store configuration
└── utils/              # Utility functions and constants
```

## Learn More

To learn more about the technologies used in this project, take a look at the following resources:

-   Next.js Documentation - learn about Next.js features and API.
-   React Documentation - learn about React.
-   Redux Toolkit Documentation - learn about modern Redux.
-   Konva.js Documentation - learn about the canvas framework.

## Deployment

The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js.

Check out the Next.js deployment documentation for more details.

