import { createSlice } from '@reduxjs/toolkit';
import { generateId, constrainToCanvas } from '../../utils/canvasUtils';
import { DEFAULT_RECTANGLE, SHAPE_TYPES } from '../../utils/constants';

export type CanvasElement = {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  draggable: boolean;
  name: string;
  src?: string;
};

export type CanvasRectangleElement = CanvasElement & {
  type: typeof SHAPE_TYPES.RECTANGLE;
  fill: string;
  stroke: string;
  strokeWidth: number;
};

export type CanvasImageElement = CanvasElement & {
  type: typeof SHAPE_TYPES.IMAGE;
  src: string;
};

type CanvasState = {
  elements: CanvasElement[];
  selectedElementId: string | null;
  canvasSize: { width: number; height: number };
};

const initialState: CanvasState = {
  elements: [],
  selectedElementId: null,
  canvasSize: { width: 800, height: 600 },
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    addRectangle: (state, action) => {
      const { x = 50, y = 50 } = action.payload || {};
      
      const newRectangle = {
        id: generateId(),
        type: SHAPE_TYPES.RECTANGLE,
        x, y,
        width: DEFAULT_RECTANGLE.width,
        height: DEFAULT_RECTANGLE.height,
        fill: DEFAULT_RECTANGLE.fill,
        stroke: DEFAULT_RECTANGLE.stroke,
        strokeWidth: DEFAULT_RECTANGLE.strokeWidth,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        draggable: true,
        name: `Rectangle ${state.elements.length + 1}`,
      };
      
      state.elements.push(newRectangle);
      state.selectedElementId = newRectangle.id;
    },

    addImage: (state, action) => {
      const { x = 50, y = 50, src, width = 100, height = 100, name } = action.payload;
      
      const newImage = {
        id: generateId(),
        type: SHAPE_TYPES.IMAGE,
        x, y, width, height, src,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        draggable: true,
        name: name || `Image ${state.elements.length + 1}`,
      };
      
      state.elements.push(newImage);
      state.selectedElementId = newImage.id;
    },

    updateElement: (state, action) => {
      const { id, updates } = action.payload;
      const elementIndex = state.elements.findIndex(el => el.id === id);
      
      if (elementIndex !== -1) {
        if ('x' in updates || 'y' in updates || 'width' in updates || 'height' in updates) {
          const element = state.elements[elementIndex];
          const newX = updates.x !== undefined ? updates.x : element.x;
          const newY = updates.y !== undefined ? updates.y : element.y;
          const newWidth = updates.width !== undefined ? updates.width : element.width;
          const newHeight = updates.height !== undefined ? updates.height : element.height;
          
          const constrainedPos = constrainToCanvas(newX, newY, newWidth, newHeight);
          updates.x = constrainedPos.x;
          updates.y = constrainedPos.y;
        }
        
        state.elements[elementIndex] = { ...state.elements[elementIndex], ...updates };
      }
    },

    deleteElement: (state, action) => {
      const id = action.payload;
      state.elements = state.elements.filter(el => el.id !== id);
      if (state.selectedElementId === id) {
        state.selectedElementId = null;
      }
    },

    selectElement: (state, action) => {
      state.selectedElementId = action.payload;
    },

    clearSelection: (state) => {
      state.selectedElementId = null;
    },

    loadCanvasState: (state, action) => {
      const { elements, selectedElementId } = action.payload;
      state.elements = elements || [];
      state.selectedElementId = selectedElementId || null;
    },
  },
});

export const {
  addRectangle,
  addImage,
  updateElement,
  deleteElement,
  selectElement,
  clearSelection,
  loadCanvasState,
} = canvasSlice.actions;

export const selectAllElements = (state: { canvas: CanvasState }) => state.canvas.elements;
export const selectSelectedElementId = (state: { canvas: CanvasState }) => state.canvas.selectedElementId;

export default canvasSlice.reducer;
