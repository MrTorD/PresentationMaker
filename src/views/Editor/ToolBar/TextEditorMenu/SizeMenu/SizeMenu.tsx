import { useEffect, useState } from "react";
import { useTextEditor } from "../../../../../contexts/TextEditorContext";
import styles from "./SizeMenu.module.css";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";

function SizeMenu() {
  const { activeText } = useTextEditor();
  const [inputValue, setInputValue] = useState("12");
  const [isListOpen, setIsListOpen] = useState(false);

  const sizes = [4, 8, 9, 12, 16, 32, 64, 96];

  const attributes = activeText?.getAttributes("textStyle");
  const curSize = parseInt(attributes?.fontSize) || 12;

  const setSize = (size: number) => {
    activeText?.chain().focus().setFontSize(`${size}px`).run();
    setInputValue(`${size}`);
    if (activeText?.flushSave) activeText.flushSave();
  };

  const changeSize = (delta: number) => {
    const newSize = `${curSize + delta}px`;
    activeText?.chain().setFontSize(newSize).focus().run();
  };

  useEffect(() => {
    if (activeText) {
      const size = activeText.getAttributes("textStyle").fontSize || "16px";
      setInputValue(size.replace("px", ""));
    }
  }, [activeText, activeText?.state.selection]);

  if (!activeText) return null;
  return (
    <div className={styles["container"]}>
      <button
        className={styles["button"]}
        onClick={(e) => {
          e.preventDefault();
          changeSize(-2);
        }}
      >
        <MinusIcon size={16} color="#fff" weight="bold"></MinusIcon>
      </button>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onMouseDown={(e) => {
            setIsListOpen(true);
            (e.target as HTMLInputElement).select();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") (e.target as HTMLInputElement).blur();
          }}
          onBlur={() => {
            const size = parseInt(inputValue);
            if (!isNaN(size)) setSize(size);
            setIsListOpen(false);
          }}
          className={styles["input"]}
        ></input>

        {isListOpen && (
          <div className={styles["list"]}>
            {sizes.map((size) => (
              <button
                key={size}
                className={styles["list-item"]}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setInputValue(`${size}`);
                  setSize(size);
                  setIsListOpen(false);
                }}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        className={styles["button"]}
        onClick={(e) => {
          e.preventDefault();
          changeSize(+2);
        }}
      >
        <PlusIcon size={16} color="#fff" weight="bold"></PlusIcon>
      </button>
    </div>
  );
}

export default SizeMenu;
