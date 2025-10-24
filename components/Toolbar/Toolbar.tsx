"use client";

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  addRectangle,
  addImage,
  CanvasImageElement,
} from "../../services/slices/canvasSlice";
import { fileToDataURL, validateImageFile } from "../../utils/canvasUtils";
import UndoRedoButtons from "./UndoRedoButton";

const Toolbar = () => {
  const dispatch = useDispatch();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleAddRectangle = () => {
    dispatch(addRectangle({}));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setUploadError(null);

    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setUploadError(validation.error);
      return;
    }

    setUploading(true);
    try {
      const dataUrl = await fileToDataURL(file);
      const img = new Image();
      img.src = dataUrl as string;
      img.onload = () => {
        const newImage: Partial<CanvasImageElement> = {
          src: dataUrl as string,
          width: img.width,
          height: img.height,
          name: file.name,
        };
        dispatch(addImage(newImage));
      };
    } catch (err) {
      setUploadError("Failed to load image");
    }
    setUploading(false);
    e.target.value = '';
  };

  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={handleAddRectangle}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none"
        type="button"
      >
        Add Rectangle
      </button>

      <label
        htmlFor="file-upload"
        className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-gray-700 cursor-pointer ${
          uploading ? "opacity-50 pointer-events-none" : ""
        }`}
      >
        {uploading ? "Uploading..." : "Upload Image"}
      </label>
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={uploading}
      />

      {uploadError && <p className="text-red-600">{uploadError}</p>}

      <UndoRedoButtons />
    </div>
  );
};

export default Toolbar;
