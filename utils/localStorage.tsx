import { STORAGE_KEY } from './constants';

export const saveToLocalStorage = (data: any) => {
  if (typeof window !== 'undefined') {
    try {
      const serializedData = JSON.stringify(data);
      localStorage.setItem(STORAGE_KEY, serializedData);
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  }
  return false;
};


export const loadFromLocalStorage = () => {
  if (typeof window !== 'undefined') {
    try {
      const serializedData = localStorage.getItem(STORAGE_KEY);
      if (serializedData === null) return null;
      return JSON.parse(serializedData);
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  }
  return null;
};


export const clearLocalStorage = () => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
  return false;
};
