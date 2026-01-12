import type { Editor } from "@tiptap/react";
import SizeMenu from "./SizeMenu/SizeMenu";
import styles from "./TextEditorMenu.module.css";
import FontMenu from "./FontMenu/FontMenu";

type TextEditorMenuProps = {
  text: Editor | null;
};

function TextEditorMenu(props: TextEditorMenuProps) {
  const text = props.text;
  if (!text) return null;

  return (
    <div className={styles["text-editor-menu"]}>
      <FontMenu />
      <SizeMenu />
    </div>
  );
}

export default TextEditorMenu;
