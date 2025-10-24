"use client";

import React, { useEffect, useRef } from "react";
import {
  Stage,
  Layer,
  Rect,
  Image as KonvaImage,
  Transformer,
  Text,
} from "react-konva";
import Konva from "konva";
import { useDispatch, useSelector } from "react-redux";
import useImage from "use-image";
import {
  updateElement,
  selectElement,
  deleteElement,
  CanvasRectangleElement,
  CanvasImageElement,
  CanvasElement,
  selectAllElements,
  selectSelectedElementId,
} from "@/services/slices/canvasSlice";
import { CANVAS_CONFIG, SHAPE_TYPES } from "@/utils/constants";

interface CanvasShapeProps {
  shape: CanvasRectangleElement;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (changes: Partial<CanvasRectangleElement>) => void;
  dispatch: any;
}

interface CanvasImageProps {
  element: CanvasImageElement;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (changes: Partial<CanvasImageElement>) => void;
}

const CanvasShape: React.FC<CanvasShapeProps> = ({
  shape,
  isSelected,
  onSelect,
  onChange,
  dispatch,
}) => {
  const shapeRef = useRef<Konva.Rect>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Rect
        ref={shapeRef}
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        fill={shape.fill}
        stroke={shape.stroke}
        strokeWidth={shape.strokeWidth}
        rotation={shape.rotation}
        draggable={true}
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={() => {
          const node = shapeRef.current;
          if (!node) return;

          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);

          onChange({
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max(5, node.height() * scaleY),
            rotation: node.rotation(),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          anchorSize={8}
          rotateAnchorOffset={30}
          borderDash={[6, 2]}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
      {isSelected && (
        <Text
          x={shape.x + shape.width - 10}
          y={shape.y - 20}
          text="X"
          fontSize={20}
          fill="red"
          onClick={() => dispatch(deleteElement(shape.id))}
          onTap={() => dispatch(deleteElement(shape.id))}
          draggable={false}
        />
      )}
    </>
  );
};

interface CanvasImageProps {
  element: CanvasImageElement;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (changes: Partial<CanvasImageElement>) => void;
  dispatch: any;
}
const CanvasImage: React.FC<CanvasImageProps> = ({
  element,
  isSelected,
  onSelect,
  onChange,
  dispatch,
}) => {
  const [image] = useImage(element.src, "anonymous");
  const shapeRef = useRef<Konva.Image>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <KonvaImage
        ref={shapeRef}
        image={image}
        x={element.x}
        y={element.y}
        width={element.width}
        height={element.height}
        rotation={element.rotation}
        draggable={true}
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({ x: e.target.x(), y: e.target.y() });
        }}
        onTransformEnd={() => {
          const node = shapeRef.current;
          if (!node) return;

          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);

          const changes = {
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max(5, node.height() * scaleY),
            rotation: node.rotation(),
          };
          onChange(changes);
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          anchorSize={8}
          rotateAnchorOffset={30}
          borderDash={[6, 2]}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 5 || newBox.height < 5) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
      {isSelected && (
        <Text
          x={element.x + element.width - 10}
          y={element.y - 20}
          text="X"
          fontSize={20}
          fill="red"
          onClick={() => dispatch(deleteElement(element.id))}
          onTap={() => dispatch(deleteElement(element.id))}
          draggable={false}
        />
      )}
    </>
  );
};

const Canvas = () => {
  const dispatch = useDispatch();
  const elements: CanvasElement[] = useSelector(selectAllElements);
  const selectedId = useSelector(selectSelectedElementId);
  const stageRef = useRef<Konva.Stage>(null);

  const handleSelect = (id: string | null) => {
    dispatch(selectElement(id));
  };

  const handleDragOrTransform = (
    id: string,
    changes: Partial<CanvasElement>
  ) => {
    dispatch(updateElement({ id, updates: changes }));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        dispatch(deleteElement(selectedId));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch, selectedId]);

  return (
    <Stage
      width={CANVAS_CONFIG.WIDTH}
      height={CANVAS_CONFIG.HEIGHT}
      style={{ backgroundColor: CANVAS_CONFIG.BACKGROUND_COLOR }}
      ref={stageRef}
      onMouseDown={(e) => {
        const clickedOnEmpty = e.target === e.target.getStage();
        if (clickedOnEmpty) {
          dispatch(selectElement(null));
        }
      }}
      tabIndex={0}
    >
      <Layer>
        {elements.map((el: CanvasElement) =>
          el.type === SHAPE_TYPES.RECTANGLE ? (
            <CanvasShape
              key={el.id}
              shape={el as CanvasRectangleElement}
              isSelected={el.id === selectedId}
              onSelect={() => handleSelect(el.id)}
              onChange={(changes) => handleDragOrTransform(el.id, changes)}
              dispatch={dispatch}
            />
          ) : (
            <CanvasImage
              key={el.id}
              element={el as CanvasImageElement}
              isSelected={el.id === selectedId}
              onSelect={() => handleSelect(el.id)}
              onChange={(changes) => handleDragOrTransform(el.id, changes)}
              dispatch={dispatch}
            />
          )
        )}
      </Layer>
    </Stage>
  );
};

export default Canvas;
