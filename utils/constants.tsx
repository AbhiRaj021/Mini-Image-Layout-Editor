export const CANVAS_CONFIG = {
  WIDTH: 800,
  HEIGHT: 600,
  BACKGROUND_COLOR: '#ffffff',
  GRID_SIZE: 20,
};

export const SHAPE_TYPES = {
  RECTANGLE: 'rectangle',
  IMAGE: 'image',
};

export const DEFAULT_RECTANGLE = {
  width: 100,
  height: 100,
  fill: '#3b82f6',
  stroke: '#1e40af',
  strokeWidth: 2,
};

export const STORAGE_KEY = 'mini-editor-canvas-data';
export const MAX_HISTORY_SIZE = 50;
export const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
export const MAX_IMAGE_SIZE_MB = 5;
