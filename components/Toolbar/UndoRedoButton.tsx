'use client';

import React from 'react';
import useCanvasHistory from '../../hooks/useCanvasHistory';

const UndoRedoButtons = () => {
  const { undoHandler, redoHandler, canUndo, canRedo } = useCanvasHistory();

  return (
    <div className="flex space-x-2">
      <button
        onClick={undoHandler}
        disabled={!canUndo}
        className={`px-3 py-1 rounded border ${
          canUndo ? 'border-gray-700 text-gray-700 hover:bg-gray-100' : 'border-gray-300 text-gray-300 cursor-not-allowed'
        }`}
      >
        Undo
      </button>
      <button
        onClick={redoHandler}
        disabled={!canRedo}
        className={`px-3 py-1 rounded border ${
          canRedo ? 'border-gray-700 text-gray-700 hover:bg-gray-100' : 'border-gray-300 text-gray-300 cursor-not-allowed'
        }`}
      >
        Redo
      </button>
    </div>
  );
};

export default UndoRedoButtons;
