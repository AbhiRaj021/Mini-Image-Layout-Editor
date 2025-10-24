'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectElement,
  selectAllElements,
  selectSelectedElementId,
} from '../../services/slices/canvasSlice';
import { getElementDisplayName } from '../../utils/canvasUtils';

const Sidebar = () => {
  const elements = useSelector(selectAllElements);
  const selectedId = useSelector(selectSelectedElementId);
  const dispatch = useDispatch();

  const handleSelect = (id: string | null) => {
    dispatch(selectElement(id));
  };

  return (
    <div className="p-4 h-full overflow-y-auto">
      <h2 className="font-bold text-lg mb-2 text-black">Elements</h2>
      {elements.length === 0 && (
        <p className="text-black">No elements added</p>
      )}
      <ul>
        {elements.map((el) => (
          <li
            key={el.id}
            onClick={() => handleSelect(el.id)}
            className={`cursor-pointer p-2 rounded text-black ${
              el.id === selectedId ? 'bg-blue-500 font-semibold' : 'hover:bg-blue-500'
            }`}
          >
            <div className="flex justify-between">
              <span>{getElementDisplayName(el)}</span>
              <span className="text-xs text-gray-600">x: {Math.round(el.x)}, y: {Math.round(el.y)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
