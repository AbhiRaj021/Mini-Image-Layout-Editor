import {
  CANVAS_CONFIG,
  MAX_IMAGE_SIZE_MB,
  SUPPORTED_IMAGE_TYPES,
} from "./constants";


export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};


export const constrainToCanvas = (
  x: number,
  y: number,
  width: number,
  height: number
) => {
  const constrainedX = Math.max(0, Math.min(x, CANVAS_CONFIG.WIDTH - width));
  const constrainedY = Math.max(0, Math.min(y, CANVAS_CONFIG.HEIGHT - height));
  return { x: constrainedX, y: constrainedY };
};


export const fileToDataURL = (file: File) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target) {
        resolve(e.target.result);
      } else {
        reject(new Error("FileReader event target is null"));
      }
    };
    reader.onerror = (e) => reject(e);
    reader.readAsDataURL(file);
  });
};


export const validateImageFile = (file: File) => {
  if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type. Supported types: ${SUPPORTED_IMAGE_TYPES.join(
        ", "
      )}`,
    };
  }

  if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
    return {
      valid: false,
      error: `File is too large. Max size: ${MAX_IMAGE_SIZE_MB}MB`,
    };
  }

  return { valid: true, error: null };
};


export const getElementDisplayName = (element: any) => {
  if (element.type === "rectangle") {
    return `Rectangle ${element.id.slice(-4)}`;
  }
  if (element.type === "image") {
    return element.name || `Image ${element.id.slice(-4)}`;
  }
  return `Element ${element.id.slice(-4)}`;
};
