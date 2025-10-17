import { useRef, useState } from "react";
import { addImage, addSlide, addText } from "../../stock/functions.js";
import { dispatch } from "../../stock/Presentation.js";
import type { Slide } from "../../stock/types.js";
import styles from "./WorkingArea.module.css";
import SlideObject from "./SlideObject/SlideObject.tsx";
import { useDragAndDrop } from "../../stock/useDragAndDrop.ts";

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

  const setDragAndDrop = useDragAndDrop();
  const objRefs = useRef<ElementsRef>({});
  const [focusedObjId, setFocusedObjId] = useState<string | null>(null);

  const slideObjects = slide?.slideObjects.map((o) => (
    <div key={o.id}>
      <SlideObject
        o={o}
        slideId={slide.id}
        objRefs={objRefs}
        isFocused={o.id === focusedObjId}
        setFocusedObjId={setFocusedObjId}
        setDragAndDrop={setDragAndDrop}
      ></SlideObject>
    </div>
  ));

  return (
    <div className={styles["main-slide"]} style={{ width, height }}>
      {slideObjects}
      {!slide ? (
        <div
          className={styles["create-slide"]}
          style={{ width, height }}
          onClick={() => dispatch(addSlide)}
        >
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
