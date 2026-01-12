import { useEffect, useState } from "react";
import { useTextEditor } from "../../../../../contexts/TextEditorContext";
import styles from "./FontMenu.module.css";

function FontMenu() {
  const { activeText } = useTextEditor();
  const [inputValue, setInputValue] = useState("Arial");
  const [isListOpen, setIsListOpen] = useState(false);

  const fonts = [
    "Arial",
    "Times New Roman",
    "Georgia",
    "Verdana",
    "Inter",
    "Calibri",
    "Courier New",
  ];

  const curFont = activeText?.getAttributes("textStyle").fontFamily || "Arial";

  const setFont = (font: string) => {
    activeText?.chain().focus().setFontFamily(font).run();
    setInputValue(font);
    if (activeText?.flushSave) activeText.flushSave();
  };

  useEffect(() => {
    if (activeText) setInputValue(curFont);
  }, [activeText, curFont]);

  const filteredFonts = fonts.filter((font) =>
    font.toLowerCase().includes(inputValue.toLowerCase()),
  );

  const fontsToDisplay = inputValue !== curFont ? filteredFonts : fonts;

  if (!activeText) return null;

  return (
    <div className={styles["container"]}>
      <div>
        <input
          className={styles["input"]}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setIsListOpen(true);
          }}
          onMouseDown={(e) => {
            setIsListOpen(true);
            (e.target as HTMLInputElement).select();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setFont(inputValue);
              (e.target as HTMLInputElement)?.blur();
            }
          }}
          onBlur={() => {
            setIsListOpen(false);
          }}
        ></input>
        {isListOpen && (
          <div className={styles["list"]}>
            {fontsToDisplay.map((font) => (
              <button
                key={font}
                className={styles["list-item"]}
                style={{ fontFamily: font }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setFont(font);
                  setIsListOpen(false);
                }}
              >
                {font}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FontMenu;
