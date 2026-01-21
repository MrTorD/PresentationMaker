import { PlusIcon } from "@phosphor-icons/react";
import styles from "./ColorMenu.module.css";
import { useRef } from "react";
import type { Editor } from "@tiptap/react";
import colors from "./colors";

type ColorMenuProps = {
  editor: Editor;
  onClose: () => void;
};

function ColorMenu(props: ColorMenuProps) {
  const { editor, onClose } = props;
  const colorInputRef = useRef<HTMLInputElement>(null);

  const { currentColor } = editor.getAttributes("textStyle");

  const setColor = (color: string) => {
    editor.chain().focus(false).setColor(color).run();
    if (editor.flushSave) editor.flushSave();
  };

  return (
    <div className={styles["drop-down"]}>
      <div className={styles["colors"]}>
        {colors.map((color) => (
          <button
            key={color}
            className={styles["color-button"]}
            style={{ backgroundColor: color }}
            onClick={() => {
              setColor(color);
              onClose();
            }}
          />
        ))}
      </div>

      <div className={styles["divider"]} />

      <button
        className={styles["custom-color-button"]}
        onMouseDown={(e) => {
          e.preventDefault();
          colorInputRef.current?.click();
          colorInputRef.current?.focus();
        }}
      >
        <PlusIcon size={14} />
        Свой цвет
      </button>
      <input
        ref={colorInputRef}
        type="color"
        className={styles["color-input"]}
        defaultValue={currentColor || "#000000"}
        onBlur={(e) => {
          const newColor = e.target.value;
          if (newColor !== currentColor) setColor(newColor);
          onClose();
        }}
      ></input>
    </div>
  );
}

export default ColorMenu;
