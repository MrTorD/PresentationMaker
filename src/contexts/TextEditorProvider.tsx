import type { Editor } from "@tiptap/react";
import { useState, type ReactNode } from "react";
import { TextEditorContext } from "./TextEditorContext";

const TextEditorProvider = ({ children }: { children: ReactNode }) => {
  const [activeText, setActiveText] = useState<Editor | null>(null);

  return (
    <TextEditorContext.Provider value={{ activeText, setActiveText }}>
      {children}
    </TextEditorContext.Provider>
  );
};

export default TextEditorProvider;
