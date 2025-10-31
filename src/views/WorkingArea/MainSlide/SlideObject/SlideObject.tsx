import styles from "./SlideObject.module.css";
import type { ImageField, TextField } from "../../../../stock/types.ts";
import { useRef } from "react";
import { useDragAndDrop, type Size } from "../../../../stock/useDragAndDrop.ts";
import Borders from "./Borders/Borders.tsx";
import { dispatch } from "../../../../stock/Presentation.ts";
import {
  addObjectToSelection,
  changeObjPositon,
  removeObjectFromSelection,
} from "../../../../stock/functions.ts";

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
    isResetingSize: false,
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

  const defaultStyle = {
    left: `${size.x}px`,
    top: `${size.y}px`,
    width: `${size.w}px`,
    height: `${size.h}px`,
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
          ...defaultStyle,
          left: size.w < 0 ? size.x + size.w : size.x,
          top: size.h < 0 ? size.y + size.h : size.y,
        }}
      >
        {o.type === "text" && (
          <button
            className={styles["slide-object-content"]}
            style={{
              ...defaultStyle,
              font: o.font,
              fontSize: o.size,
              width: size.w < 0 ? -size.w : size.w,
              height: size.h < 0 ? -size.h : size.h,
              left: size.w < 0 ? size.x + size.w : size.x,
              top: size.h < 0 ? size.y + size.h : size.y,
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
            onMouseDown={(e: React.MouseEvent) => {
              onMouseDown(e, onDrag);
              ref.current?.focus();
            }}
            style={{
              ...defaultStyle,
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
            }}
          ></img>
        )}
      </div>
    </>
  );
}
export default SlideObject;
