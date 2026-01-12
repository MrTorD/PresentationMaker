import type { Editor } from "@tiptap/react";
import { createContext, useContext } from "react";

type TextEditorContextType = {
  activeText: Editor | null;
  setActiveText: (editor: Editor | null) => void;
};

export const TextEditorContext = createContext<TextEditorContextType | null>(
  null,
);

export const useTextEditor = () => {
  const context = useContext(TextEditorContext);
  if (!context) {
    throw new Error("useTextEditor must be used in EditorProvider");
  }
  return context;
};
