import { useEffect, useRef, useState } from "react";
import {
  addImage,
  addSlide,
  addText,
  changeObjPositon,
} from "../../stock/functions.js";
import { dispatch } from "../../stock/Presentation.js";
import type { Slide, Object } from "../../stock/types.js";
import styles from "./WorkingArea.module.css";
import SlideObject from "./SlideObject/SlideObject.tsx";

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
  const [element, setElement] = useState<HTMLElement | null>(null);

  const handleMouseDown = (
    e: React.MouseEvent,
    id: string | null,
    w: number,
    h: number,
  ) => {
    if (id === null) return;
    const elm = objRefs.current[id];
    if (elm === null) return;
    const rect = elm.getBoundingClientRect();
    const shiftX = e.clientX - rect.left;
    const shiftY = e.clientY - rect.top;

    setElement(elm);
    setDragableObjProps({ id, shiftX, shiftY, w, h });
  };

  const handleMouseUp = () => {
    setDragableObjProps(null);
  };

  const [draggableObjProps, setDragableObjProps] = useState<{
    id: string;
    shiftX: number;
    shiftY: number;
    w: number;
    h: number;
  } | null>(null);

  const [focusedObj, setFocusedObj] = useState<Object | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (element === null || draggableObjProps === null) return;
      const parent = element.offsetParent as HTMLElement;
      const x = e.pageX - parent.offsetLeft - draggableObjProps.shiftX;
      const y = e.pageY - parent.offsetTop - draggableObjProps.shiftY;
      const maxX = parent.offsetWidth - element.offsetWidth;
      const maxY = parent.offsetHeight - element.offsetHeight;

      dispatch(
        changeObjPositon,
        slide?.id,
        draggableObjProps.id,
        Math.max(0, Math.min(x, maxX)),
        Math.max(0, Math.min(y, maxY)),
        draggableObjProps.w,
        draggableObjProps.h,
      );
    };
    if (draggableObjProps != null) {
      const elm = objRefs.current[draggableObjProps.id];
      if (elm == null) return;

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggableObjProps, element, slide]);

  const slideObjects = slide?.slideObjects.map((o) => (
    <div key={o.id}>
      <SlideObject
        o={o}
        objRefs={objRefs}
        isFocused={o === focusedObj}
        setFocusedObject={setFocusedObj}
        handleMouseDown={handleMouseDown}
      ></SlideObject>
    </div>
  ));

  return (
    <div className={styles["main-slide"]}>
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
