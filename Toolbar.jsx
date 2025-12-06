import React from "react";
import { useCanvasStore } from "../store/canvasStore";

export default function Toolbar() {
  const {
    addRect,
    addCircle,
    addText,
    addSticky,
    deleteSelected,
    zoomIn,
    zoomOut,
    undo,
    redo,
  } = useCanvasStore();

  return (
    <div style={styles.toolbar}>
      <button onClick={addRect}>⬛ Rectangle</button>
      <button onClick={addCircle}>⚪ Circle</button>
      <button onClick={addText}>🔤 Text</button>
      <button onClick={addSticky}>📝 Sticky</button>

      <div style={styles.separator} />

      <button onClick={deleteSelected}>🗑 Delete</button>

      <div style={styles.separator} />

      <button onClick={zoomIn}>➕ Zoom In</button>
      <button onClick={zoomOut}>➖ Zoom Out</button>

      <div style={styles.separator} />

      <button onClick={undo}>↩ Undo</button>
      <button onClick={redo}>↪ Redo</button>
    </div>
  );
}

const styles = {
  toolbar: {
    display: "flex",
    gap: "8px",
    padding: "10px",
    background: "#f4f4f4",
    borderBottom: "1px solid #ddd",
    alignItems: "center",
  },
  separator: {
    width: "1px",
    height: "28px",
    background: "#ccc",
    margin: "0 6px",
  }
};
