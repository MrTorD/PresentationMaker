import { useEffect, useRef, useState } from "react";
import { addImage, addText, changeObjPositon } from "../stock/functions.js";
import { dispatch } from "../stock/Presentation.js";
import type { Slide, Object } from "../stock/types.js";
import styles from "./WorkingArea.module.css";
import { dragStart, dragEnd } from "../stock/drag'n'drop.ts";
import DragPoints from "./DragPoint.tsx";

type WorkingAreaProps = {
  slide?: Slide;
  width: number;
  height: number;
};

export type ElementsRef = Record<string, HTMLElement | null>;

function WorkingArea(props: WorkingAreaProps) {
  const slide = props.slide;
  const width = props.width;
  const height = props.height;

  const objRefs = useRef<ElementsRef>({});
  const pointsRefs = useRef<ElementsRef>({});
  const [draggableObjId, setDragableObjId] = useState<string | null> (null)

  const [focusedObj, setFocusedObj] = useState<Object | null>(null);

  useEffect(() => {
    if (draggableObjId != null) {
      dragStart(objRefs.current[draggableObjId], setDragableObjId);
    }
    return () => {
      if (draggableObjId != null) {
        const newObj: Object | undefined = dragEnd();
        if (newObj)
          dispatch(
            changeObjPositon,
            slide?.id,
            draggableObjId,
            newObj.x,
            newObj.y,
            newObj.w,
            newObj.h,
          );
      }
    };
  }, [draggableObjId, slide?.id]);

  const slideObjects = slide?.slideObjects.map((o) => (
    <div key={o.id}>
      {o.type === "text" && (
        <button
          className={styles["text-field"]}
          onFocus={() => setFocusedObj(o)}
          onBlur={() => setFocusedObj(null)}
          style={{
            top: o.y + "px",
            left: o.x + "px",
            font: o.font,
            fontSize: o.size,
            width: o.w,
            height: o.h,
          }}
          ref={(elm) => {
            objRefs.current[o.id] = elm;
          }}
          onMouseDown={() => setDragableObjId(o.id)}
          onMouseUp={() => setDragableObjId(null)}
        >
          {o.text}
        </button>
      )}

      {o.type === "image" && (
        <img
          draggable={false}
          tabIndex={0}
          onFocus={() => setFocusedObj(o)}
          onBlur={() => setFocusedObj(null)}
          ref={(elm) => {
            objRefs.current[o.id] = elm;
          }}
          className={styles["image-field"]}
          style={{ top: o.y + "px", left: o.x + "px", width: o.w, height: o.h }}
          src={o.src}
          onMouseDown={() => setDragableObjId(o.id)}
          onMouseUp={() => setDragableObjId(null)}
        ></img>
      )}
      {o === focusedObj && (
        <DragPoints focusedObj={focusedObj} refs={pointsRefs}></DragPoints>
      )}
    </div>
  ));

  return (
    <div className={styles["main-slide"]}>
      {slideObjects}
      {!slide ? (
        <div className={styles["create-slide"]} style={{ width, height }}>
          Создать слайд
        </div>
      ) : slide.background.type === "picture" ? (
        <img
          draggable={false}
          onClick={(e) => {
            const elm = e.target as HTMLElement;
            const w = 300;
            const h = 200;
            const x = e.clientX - elm.getBoundingClientRect().left - w / 2;
            const y = e.clientY - elm.getBoundingClientRect().top - h / 2;
            const isText = confirm(
              "Вы хотите добавить текст?\n (ОК - для текста, Отмена - для картинки)",
            );
            if (isText) {
              dispatch(
                addText,
                slide.id,
                x,
                y,
                w,
                h,
                prompt("Введите текст", "example"),
                "Times New Roman",
                40,
              );
            } else {
              dispatch(
                addImage,
                slide.id,
                x,
                y,
                w,
                h,
                prompt("Введите URL картинки"),
              );
            }
          }}
          src={slide.background.src}
          width={width}
          height={height}
        ></img>
      ) : (
        slide.background.type === "color" && (
          <div
            onClick={(e) => {
              const elm = e.target as HTMLElement;
              const w = 300;
              const h = 200;
              const x = e.clientX - elm.getBoundingClientRect().left - w / 2;
              const y = e.clientY - elm.getBoundingClientRect().top - h / 2;
              const isText = confirm(
                "Вы хотите добавить текст?\n (ОК - для текста, Отмена - для картинки)",
              );
              if (isText) {
                dispatch(
                  addText,
                  slide.id,
                  x,
                  y,
                  w,
                  h,
                  prompt("Введите текст", "example"),
                  "Times New Roman",
                  40,
                );
              } else {
                dispatch(
                  addImage,
                  slide.id,
                  x,
                  y,
                  w,
                  h,
                  prompt("Введите URL картинки"),
                );
              }
            }}
            style={{ backgroundColor: slide.background.src, width, height }}
          ></div>
        )
      )}
    </div>
  );
}

export default WorkingArea;
