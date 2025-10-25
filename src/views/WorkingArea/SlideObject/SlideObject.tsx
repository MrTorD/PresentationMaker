import styles from "./SlideObject.module.css";
import type { ImageField, TextField } from "../../../stock/types";
import { useRef } from "react";
import { useDragAndDrop, type Size } from "../../../stock/useDragAndDrop";
import Borders from "./Borders";
import { dispatch } from "../../../stock/Presentation";
import {
  addObjectToSelection,
  changeObjPositon,
  editText,
  removeObjectFromSelection,
} from "../../../stock/functions";

type SlideObjectProps = {
  o: TextField | ImageField;
  slide: {
    id: string;
    width: number;
    height: number;
  };
  isFocused: boolean;
};

function SlideObject(props: SlideObjectProps) {
  const o = props.o;
  const slide = props.slide;
  const isFocused = props.isFocused;

  const ref = useRef<HTMLElement | null>(null);
  const { size, onMouseDown } = useDragAndDrop({
    startX: o.x,
    startY: o.y,
    startW: o.w,
    startH: o.h,
    maxX: slide.width - o.w,
    maxY: slide.height - o.h,
    onFinish: (newSize: Size) =>
      dispatch(
        changeObjPositon,
        slide.id,
        o.id,
        newSize.x,
        newSize.y,
        newSize.w,
        newSize.h,
      ),
  });

  const onDrag = (
    delta: { x: number; y: number },
    startSize: { x: number; y: number; w: number; h: number },
  ) => {
    return {
      x: startSize.x + delta.x,
      y: startSize.y + delta.y,
      w: o.w,
      h: o.h,
    };
  };

  return (
    <>
      {isFocused && (
        <Borders
          focusedObj={o}
          onMouseDown={onMouseDown}
          onDrag={onDrag}
          borderSize={size}
          slide={slide}
        ></Borders>
      )}

      <div
        ref={(elm) => {
          ref.current = elm;
        }}
        tabIndex={0}
        draggable={false}
        className={styles["slide-object"]}
        onFocus={() => dispatch(addObjectToSelection, o.id, slide.id)}
        onBlur={() => dispatch(removeObjectFromSelection, o.id, slide.id)}
        style={{
          left: `${size.x}px`,
          top: `${size.y}px`,
          width: `${size.w}px`,
          height: `${size.h}px`,
        }}
      >
        {o.type === "text" && (
          <button
            onMouseDown={() =>
              dispatch(editText, slide.id, o.id, Math.random())
            }
            className={styles["slide-object-content"]}
            style={{
              left: `${size.x}px`,
              top: `${size.y}px`,
              width: `${size.w}px`,
              height: `${size.h}px`,
            }}
          >
            {o.text}
          </button>
        )}
        {o.type === "image" && (
          <img
            src={o.src}
            tabIndex={0}
            draggable={false}
            className={styles["slide-object-content"]}
            // onFocus={() => dispatch(addObjectToSelection, o.id, slide.id)}
            // onBlur={() => dispatch(removeObjectFromSelection, o.id, slide.id)}
            onMouseDown={(e: React.MouseEvent) => {
              onMouseDown(e, onDrag);
              ref.current?.focus();
            }}
            style={{
              left: size.x,
              top: size.y,
              width: size.w,
              height: size.h,
            }}
          ></img>
        )}
      </div>
    </>
  );
}
export default SlideObject;
