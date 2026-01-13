import { useEditorState, type Editor } from "@tiptap/react";
import type React from "react";
import styles from "./TextStyleButtons.module.css";
import {
  PaletteIcon,
  TextAUnderlineIcon,
  TextBIcon,
  TextItalicIcon,
  TextStrikethroughIcon,
} from "@phosphor-icons/react";
import { memo, useState } from "react";
import ColorMenu from "./ColorMenu/ColorMenu";

type TextStyleButtonsProps = {
  editor: Editor;
};

function TextStyleButtons(props: TextStyleButtonsProps) {
  const editor = props.editor;
  const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
  const { isBold, isItalic, isStrike, isUnderline, currentColor } =
    useEditorState({
      editor,
      selector: (ctx) => ({
        isBold: ctx.editor.isActive("bold"),
        isItalic: ctx.editor.isActive("italic"),
        isStrike: ctx.editor.isActive("strike"),
        isUnderline: ctx.editor.isActive("underline"),
        currentColor: ctx.editor.getAttributes("textStyle").color || "#ffffff",
      }),
    });

  const toggleStyle = (
    e: React.MouseEvent,
    method: "toggleBold" | "toggleItalic" | "toggleStrike" | "toggleUnderline",
  ) => {
    e.preventDefault();
    editor.chain().focus()[method]().run();

    if (editor.flushSave) editor.flushSave();
  };

  const ColorMenuMemo = memo(ColorMenu);

  return (
    <div className={styles["format-buttons"]}>
      <button
        className={`${styles["format-button"]} ${isBold ? styles["active-button"] : ""}`}
        title="Жирный"
        onMouseDown={(e) => {
          toggleStyle(e, "toggleBold");
        }}
      >
        <TextBIcon size={16} weight="bold" />
      </button>
      <button
        className={`${styles["format-button"]} ${isItalic ? styles["active-button"] : ""}`}
        title="Курсив"
        onMouseDown={(e) => {
          toggleStyle(e, "toggleItalic");
        }}
      >
        <TextItalicIcon size={16} weight="bold" />
      </button>
      <button
        className={`${styles["format-button"]} ${isStrike ? styles["active-button"] : ""}`}
        title="Зачеркнутый"
        onMouseDown={(e) => {
          toggleStyle(e, "toggleStrike");
        }}
      >
        <TextStrikethroughIcon size={16} weight="bold" />
      </button>
      <button
        className={`${styles["format-button"]} ${isUnderline ? styles["active-button"] : ""}`}
        title="Подчеркнутый"
        onMouseDown={(e) => {
          toggleStyle(e, "toggleUnderline");
        }}
      >
        <TextAUnderlineIcon size={16} weight="bold" />
      </button>

      <button
        className={styles["format-button"]}
        title="Цвет текста"
        onMouseDown={(e) => {
          e.preventDefault();
          setIsColorMenuOpen(!isColorMenuOpen);
        }}
        style={{ borderBottom: `3px solid ${currentColor}` }}
      >
        <PaletteIcon size={16} weight={"bold"} />
      </button>

      {isColorMenuOpen && (
        <ColorMenuMemo
          editor={editor}
          onClose={() => setIsColorMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default TextStyleButtons;
