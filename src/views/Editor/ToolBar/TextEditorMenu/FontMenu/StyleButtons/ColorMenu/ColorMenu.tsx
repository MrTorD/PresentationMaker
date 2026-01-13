import { PlusIcon } from "@phosphor-icons/react";
import styles from "./ColorMenu.module.css";
import { useRef } from "react";
import type { Editor } from "@tiptap/react";

type ColorMenuProps = {
  editor: Editor;
  onClose: () => void;
};

function ColorMenu(props: ColorMenuProps) {
  const { editor, onClose } = props;
  const colorInputRef = useRef<HTMLInputElement>(null);

  const colors = [
    "#000000",
    "#434343",
    "#666666",
    "#999999",
    "#b7b7b7",
    "#cccccc",
    "#d9d9d9",
    "#efefef",
    "#ffffff",
    "#980000",
    "#ff0000",
    "#ff9900",
    "#ffff00",
    "#00ff00",
    "#00ffff",
    "#4a86e8",
    "#0000ff",
    "#9900ff",
  ];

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
        defaultValue={currentColor || "#ffffff"}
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
