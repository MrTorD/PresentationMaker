import React, { createContext, useContext } from "react";
import type { ImageField, Slide, TextField } from "../stock/types";

export type TargetType =
  | { object: ImageField | TextField; slideId: string; type: "object" }
  | { slide: Slide; type: "slide" };

export type MenuPosition = { x: number; y: number };

type ContextMenuContextType = {
  onOpen: (e: React.MouseEvent, target: TargetType) => void;
  onClose: () => void;
};

export const ContextMenuContext = createContext<ContextMenuContextType | null>(
  null,
);

export const useContextMenu = () => {
  const context = useContext(ContextMenuContext);
  if (!context) {
    throw new Error("useContextMenu must be used in ContextMenuProvider");
  }
  return context;
};
