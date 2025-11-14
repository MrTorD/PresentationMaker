import styles from "./SlideObject.module.css";
import type { ImageField, TextField } from "../../../../stock/types.ts";
import { forwardRef, useImperativeHandle } from "react";
import {
  useDragAndDrop,
  type onDragFunction,
  type Size,
} from "../../../../stock/useDragAndDrop.ts";
import Borders from "./Borders/Borders.tsx";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../../common/store/index.ts";
import {
  addObjectToSelection,
  changeObjPositon,
} from "../../../../common/store/presentationSlice.ts";

type SlideObjectProps = {
  o: TextField | ImageField;
  slide: {
    id: string;
    width: number;
    height: number;
  };
  isFocused: boolean;
  onGroupDrag: (
    e: React.MouseEvent<Element, MouseEvent>,
    onDrag: onDragFunction,
  ) => void;
};

export type startDragFunc = (
  e: React.MouseEvent<Element, MouseEvent>,
  onDrag: onDragFunction,
) => void;

const SlideObject = forwardRef((props: SlideObjectProps, ref) => {
  const { o, slide, isFocused, onGroupDrag } = props;

  const dispatch = useDispatch<AppDispatch>();

  useImperativeHandle(ref, () => ({
    startDrag: onMouseDown,
  }));

  const { size, onMouseDown } = useDragAndDrop({
    startX: o.x,
    startY: o.y,
    startW: o.w,
    startH: o.h,
    onFinish: (newSize: Size) =>
      dispatch(
        changeObjPositon({
          slideId: slide.id,
          objId: o.id,
          newPosition: {
            x: newSize.x,
            y: newSize.y,
            w: newSize.w,
            h: newSize.h,
          },
        }),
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
      w: startSize.w,
      h: startSize.h,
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
          onGroupDrag={onGroupDrag}
          onDrag={onDrag}
          size={size}
          slide={slide}
        ></Borders>
      )}

      <div
        tabIndex={0}
        draggable={false}
        className={styles["slide-object"]}
        onMouseDown={() => {
          if (!isFocused)
            dispatch(
              addObjectToSelection({
                slideId: slide.id,
                clearPrevious: true,
                objIds: [o.id],
              }),
            );
        }}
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
              if (!isFocused) {
                dispatch(
                  addObjectToSelection({
                    slideId: slide.id,
                    clearPrevious: true,
                    objIds: [o.id],
                  }),
                );
                onMouseDown(e, onDrag);
              } else onGroupDrag(e, onDrag);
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
});

SlideObject.displayName = "SlideObject";
export default SlideObject;
