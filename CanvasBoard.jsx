import React from "react";
import { Stage, Layer } from "react-konva";
import ShapeRect from "./ShapeRect";
import { useCanvasStore } from "../store";

export default function CanvasBoard() {
  const shapes = useCanvasStore((s) => s.shapes);

  return (
    <Stage
      width={window.innerWidth}
      height={window.innerHeight}
      style={{ background: "#f5f5f5" }}
    >
      <Layer>
        {shapes.map((shape) => (
          <ShapeRect
            key={shape.id}
            id={shape.id}
            x={shape.x}
            y={shape.y}
          />
        ))}
      </Layer>
    </Stage>
  );
}
