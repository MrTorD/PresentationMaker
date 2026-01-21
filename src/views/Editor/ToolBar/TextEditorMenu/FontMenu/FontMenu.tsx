import { useEffect, useState } from "react";
import { useTextEditor } from "../../../../../contexts/TextEditorContext";
import styles from "./FontMenu.module.css";
import TextStyleButtons from "./TextStyleButtons/TextStyleButtons";
import { useEditorState } from "@tiptap/react";

function FontMenu() {
  const { activeText } = useTextEditor();
  const [inputValue, setInputValue] = useState("Calibri");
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

  const font = useEditorState({
    editor: activeText,
    selector: (ctx) =>
      ctx.editor?.getAttributes("textStyle").fontFamily || "Calibri",
  });

  const setFont = (font: string) => {
    activeText?.chain().focus().setFontFamily(font).run();
    setInputValue(font);
    if (activeText?.flushSave) activeText.flushSave();
  };

  useEffect(() => {
    if (activeText) setInputValue(font);
  }, [activeText, font]);

  const filteredFonts = fonts.filter((font) =>
    font.toLowerCase().includes(inputValue.toLowerCase()),
  );

  const fontsToDisplay = inputValue !== font ? filteredFonts : fonts;

  if (!activeText) return null;

  return (
    <div className={styles["container"]}>
      <TextStyleButtons editor={activeText} />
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
