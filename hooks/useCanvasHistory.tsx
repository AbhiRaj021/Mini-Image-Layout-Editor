import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import {
  loadCanvasState,
  selectAllElements,
} from "@/services/slices/canvasSlice";
import { saveToHistory, undo, redo, setInitialHistory } from "@/services/slices/historySlice";
import {
  saveToLocalStorage,
  loadFromLocalStorage,
} from "../utils/localStorage";

function deepEqual(a: any, b: any): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export default function useCanvasHistory() {
  const dispatch = useDispatch();
  const elements = useSelector(selectAllElements);
  const history = useSelector((state: RootState) => state.history);

  const lastSavedElementsRef = useRef<any>(null);

  useEffect(() => {
    const savedState = loadFromLocalStorage();
    if (savedState && savedState.elements) {
      dispatch(loadCanvasState(savedState));
      dispatch(setInitialHistory(savedState.elements));
      lastSavedElementsRef.current = savedState.elements;
    }
  }, [dispatch]);

  useEffect(() => {
    if (!elements) return;

    if (!deepEqual(elements, lastSavedElementsRef.current)) {
      dispatch(saveToHistory(elements));
      saveToLocalStorage({
        elements,
        selectedElementId: null,
      });
      lastSavedElementsRef.current = elements;
    }
  }, [elements, dispatch]);

  useEffect(() => {
    if (history.present && !deepEqual(elements, history.present)) {
      dispatch(
        loadCanvasState({ elements: history.present, selectedElementId: null })
      );
      saveToLocalStorage({
        elements: history.present,
        selectedElementId: null,
      });
      lastSavedElementsRef.current = history.present;
    }
  }, [history.present, dispatch, elements]);

  const undoHandler = () => {
    dispatch(undo());
  };

  const redoHandler = () => {
    dispatch(redo());
  };

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  return { undoHandler, redoHandler, canUndo, canRedo };
}
