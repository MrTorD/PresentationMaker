import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { Size } from "../../../../../../stock/useDragAndDrop";
import styles from "./TextObject.module.css";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../../../../../common/store";
import { editText } from "../../../../../../common/store/presentationSlice";
import type { TextField } from "../../../../../../stock/types";

type TextObjectProps = {
  slideId: string,
  object: TextField;
  size: Size;
};

function TextObject(props: TextObjectProps) {
  const sId = props.slideId;
  const o = props.object;
  const size = props.size;

  const dispatch = useDispatch<AppDispatch>();

  const style: React.CSSProperties = {
    width: size.w < 0 ? -size.w : size.w,
    height: size.h < 0 ? -size.h : size.h,
    transform:
      size.w < 0 && size.h < 0
        ? "scale(-1)"
        : size.w < 0
          ? "scale(-1, 1)"
          : size.h < 0
            ? "scale(1, -1)"
            : "scale(1)",
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        undoRedo: false,
      }),
    ],
    onUpdate: ({ editor }) => {
      const temp = editor.getJSON();
      console.log(temp);
      dispatch(editText({slideId: sId, objId: o.id, newContent: temp}));
    },
    content: o.content,
    editorProps: {
      attributes: {
        class: styles["container"],
      },
    },
  });
  return (
    <div style={style} className={styles["wrap-temp"]}>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TextObject;
