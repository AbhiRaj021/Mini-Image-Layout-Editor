"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import Canvas from "@/components/Canvas/Canvas";
import Sidebar from "@/components/Sidebar/Sidebar";
import Toolbar from "@/components/Toolbar/Toolbar";
import { loadCanvasState } from "@/services/slices/canvasSlice";
import { loadFromLocalStorage } from "../utils/localStorage";

export default function Home() {
  const dispatch = useDispatch();

  useEffect(() => {
    const savedState = loadFromLocalStorage();
    if (savedState) {
      dispatch(loadCanvasState(savedState));
    }
  }, [dispatch]);

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-80 bg-white shadow-lg border-r border-gray-200">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm border-b border-gray-200 p-4">
          <Toolbar />
        </div>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="bg-white rounded-lg shadow-lg border border-gray-200">
            <Canvas />
          </div>
        </div>
      </div>
    </div>
  );
}
