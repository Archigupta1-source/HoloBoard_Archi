import { create } from "zustand";

export const useCanvasStore = create((set, get) => ({
  shapes: [],
  selectedId: null,
  scale: 1,
  undoStack: [],
  redoStack: [],

  // ---------- Add Shapes ----------
  addRect: () => {
    set((state) => ({
      shapes: [
        ...state.shapes,
        { id: Date.now(), type: "rect", x: 100, y: 100, width: 150, height: 80 }
      ]
    }));
  },

  addCircle: () => {
    set((state) => ({
      shapes: [
        ...state.shapes,
        { id: Date.now(), type: "circle", x: 150, y: 150, radius: 50 }
      ]
    }));
  },

  addText: () => {
    set((state) => ({
      shapes: [
        ...state.shapes,
        { id: Date.now(), type: "text", x: 120, y: 120, text: "New Text" }
      ]
    }));
  },

  addSticky: () => {
    set((state) => ({
      shapes: [
        ...state.shapes,
        { id: Date.now(), type: "sticky", x: 100, y: 100, text: "Sticky Note" }
      ]
    }));
  },

  // ---------- Delete ----------
  deleteSelected: () => {
    set((state) => ({
      shapes: state.shapes.filter((s) => s.id !== state.selectedId),
      selectedId: null
    }));
  },

  // ---------- Zoom ----------
  zoomIn: () =>
    set((state) => ({ scale: state.scale + 0.1 })),

  zoomOut: () =>
    set((state) => ({ scale: state.scale - 0.1 })),

  // ---------- Undo / Redo (basic) ----------
  undo: () => {
    const { undoStack, redoStack, shapes } = get();
    if (undoStack.length === 0) return;

    const prev = undoStack.pop();
    redoStack.push(shapes);

    set({ shapes: prev, undoStack, redoStack });
  },

  redo: () => {
    const { undoStack, redoStack, shapes } = get();
    if (redoStack.length === 0) return;

    const next = redoStack.pop();
    undoStack.push(shapes);

    set({ shapes: next, undoStack, redoStack });
  },
}));
