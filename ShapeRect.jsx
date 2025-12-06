import { Rect } from "react-konva";
import { useCanvasStore } from "../store";

export default function ShapeRect({ id, x, y }) {
  const updateShape = useCanvasStore((s) => s.updateShape);

  return (
    <Rect
      x={x}
      y={y}
      width={120}
      height={70}
      fill="#4AB3F4"
      draggable
      onDragEnd={(e) => {
        updateShape(id, {
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
    />
  );
}

