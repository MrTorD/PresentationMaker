import { EditorContent, useEditor, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import FontFamily from "@tiptap/extension-font-family";
import { Color, FontSize, TextStyle } from "@tiptap/extension-text-style";
import { useEffect } from "react";
import type { Size } from "../../../../../../stock/useDragAndDrop";

type TextThumbnailProps = {
  content: JSONContent;
  size: Size;
  scale: number;
};

function TextThumbnail(props: TextThumbnailProps) {
  const content = props.content;
  const size = props.size;
  const scale = props.scale;

  const editor = useEditor({
    editable: false,
    content,
    extensions: [
      StarterKit.configure({
        undoRedo: false,
      }),
      FontFamily,
      TextStyle,
      FontSize,
      Color,
    ],
  });

  useEffect(() => {
    if (editor && content) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [content, editor]);

  const left = (size.w < 0 ? size.x + size.w : size.x) * scale;
  const top = (size.h < 0 ? size.y + size.h : size.y) * scale;
  const directionX = size.w < 0 ? -1 : 1;
  const directionY = size.h < 0 ? -1 : 1;

  return (
    <div
      style={{
        top: `${top}px`,
        left: `${left}px`,
        width: `${Math.abs(size.w)}px`,
        height: `${Math.abs(size.h)}px`,
        transform: `scale(${scale}) 
        translate(${directionX === -1 ? "100%" : "0"}, ${directionY === -1 ? "100%" : "0"})
        scale(${directionX}, ${directionY})`,
        transformOrigin: "top left",
        pointerEvents: "none",
        textAlign: "center",
      }}
    >
      <EditorContent editor={editor} />
    </div>
  );
}

export default TextThumbnail;
