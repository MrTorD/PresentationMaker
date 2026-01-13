import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { Size } from "../../../../../../stock/useDragAndDrop";
import styles from "./TextObject.module.css";
import { useDispatch } from "react-redux";
import {
  type AppDispatch,
  type RootState,
} from "../../../../../../common/store";
import { editText } from "../../../../../../common/store/presentationSlice";
import type { TextField } from "../../../../../../stock/types";
import FontFamily from "@tiptap/extension-text-style/font-family";
import { Color, TextStyle } from "@tiptap/extension-text-style";
import { useTextEditor } from "../../../../../../contexts/TextEditorContext";
import FontSize from "@tiptap/extension-text-style/font-size";
import { useEffect, useMemo } from "react";
import { type JSONContent } from "@tiptap/react";
import debounce from "../../../../../../stock/debounce";
import { useSelector } from "react-redux";

type TextObjectProps = {
  slideId: string;
  object: TextField;
  size: Size;
};

function TextObject(props: TextObjectProps) {
  const sId = props.slideId;
  const o = props.object;
  const size = props.size;

  const dispatch = useDispatch<AppDispatch>();
  const { activeText, setActiveText } = useTextEditor();

  const selectedObjs = useSelector(
    (state: RootState) => state.presentation?.present.selection.objsInfo,
  );
  const isSelected = selectedObjs?.some((obj) => obj.objId === o.id);

  const debouncedSave = useMemo(
    () =>
      debounce((content: JSONContent) => {
        dispatch(editText({ slideId: sId, objId: o.id, newContent: content }));
      }, 1000),
    [dispatch, sId, o.id],
  );

  const style: React.CSSProperties = {
    width: Math.abs(size.w),
    height: Math.abs(size.h),
    transform: `scale(${size.w < 0 ? -1 : 1}, ${size.h < 0 ? -1 : 1})`,
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        undoRedo: false,
      }),
      FontFamily,
      TextStyle,
      FontSize,
      Color,
    ],
    onCreate: ({ editor }) => {
      editor.flushSave = debouncedSave.flush;
    },
    onFocus: ({ editor }) => {
      setActiveText(editor);
    },
    onUpdate: ({ editor }) => {
      const newContent: JSONContent = editor.getJSON();
      debouncedSave(newContent);
    },
    onDestroy: () => setActiveText(null),
    content: o.content,
    editorProps: {
      attributes: {
        class: styles["container"],
      },
    },
  });

  useEffect(() => {
    if (!editor) return;

    if (!isSelected) {
      if (editor.isFocused) editor.commands.blur();
      if (activeText === editor) setActiveText(null);
    }
  }, [isSelected, editor, activeText, setActiveText]);

  useEffect(() => {
    if (!editor) return;

    const editorJson = editor.getJSON();

    if (JSON.stringify(o.content) !== JSON.stringify(editorJson)) {
      editor.commands.setContent(o.content, { emitUpdate: false });
    }
  }, [o.content, editor]);

  useEffect(() => {
    return () => {
      debouncedSave.flush();
    };
  }, [debouncedSave]);

  return (
    <div style={style} className={styles["wrap-temp"]}>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TextObject;
