import { useRef } from "react";
import type { Slide, Presentation } from "../../../stock/types.js";
import {
  useDragAndDrop,
  type onDragFunction,
  type Size,
} from "../../../stock/useDragAndDrop.js";
import SlideObject, { type startDragFunc } from "./SlideObject/SlideObject.js";
import { dispatch } from "../../../stock/Presentation.js";
import { addObjectToSelection } from "../../../stock/functions.js";
import styles from "./MainSlide.module.css";

type MainSlideProps = {
  presentation: Presentation;
  slide: Slide;
  width: number;
  height: number;
};

function MainSlide(props: MainSlideProps) {
  const p = props.presentation;
  const slide = props.slide;
  const width = props.width;
  const height = props.height;

  const selectionRef = useRef<HTMLDivElement | null>(null);
  const startDragRefs = useRef(new Map<string, startDragFunc>());

  const startGroupDragging = (e: React.MouseEvent, onDrag: onDragFunction) => {
    startDragRefs.current.forEach((startDrag, id) => {
      if (
        p.selection.objsInfo.some(
          (obj) => obj.objId === id && obj.slideId === slide.id,
        )
      ) {
        startDrag(e, onDrag);
      }
    });
  };

  const reverseDirection: (size: Size) => Size = (size) => {
    let newSize = { ...size };
    if (newSize.w < 0) {
      newSize.x = newSize.x + newSize.w;
      newSize.w = -newSize.w;
    }
    if (newSize.h < 0) {
      newSize.y = newSize.y + newSize.h;
      newSize.h = -newSize.h;
    }
    return newSize;
  };

  const checkIntersection: (a: Size, b: Size) => boolean = (a, b) => {
    a = reverseDirection(a);
    b = reverseDirection(b);

    return !(
      a.x + a.w < b.x ||
      a.x > b.x + b.w ||
      a.y + a.h < b.y ||
      a.y > b.y + b.h
    );
  };

  const { size, onMouseDown } = useDragAndDrop({
    startX: 0,
    startY: 0,
    startW: 0,
    startH: 0,
    isResetingSize: true,
    onFinish: (newSize: Size) => {
      const selectedObjs = slide.slideObjects.filter((obj) =>
        checkIntersection(newSize, obj),
      );
      const selectedIds = selectedObjs.map((selectedObj) => selectedObj.id);
      dispatch(addObjectToSelection, slide.id, true, ...selectedIds);
    },
  });

  const onDrag: onDragFunction = (delta: { x: number; y: number }) => {
    return {
      x: selectionStart.x,
      y: selectionStart.y,
      w: delta.x,
      h: delta.y,
    };
  };

  const selectionStart: { x: number; y: number } = { x: 0, y: 0 };

  const slideObjects = slide?.slideObjects.map((o) => (
    <SlideObject
      key={o.id}
      ref={(el: { startDrag: startDragFunc }) => {
        if (el) startDragRefs.current.set(o.id, el.startDrag);
        else startDragRefs.current.delete(o.id);
      }}
      o={o}
      slide={{ id: slide.id, width, height }}
      startGroupDragging={startGroupDragging}
      isFocused={
        !!p.selection.objsInfo.find(
          (info) => info.objId === o.id && info.slideId === slide.id,
        )
      }
    ></SlideObject>
  ));

  const selection = (
    <div
      className={styles["selection"]}
      style={{
        left: size.w < 0 ? size.x + size.w : size.x,
        top: size.h < 0 ? size.y + size.h : size.y,
        width: size.w < 0 ? -size.w : size.w,
        height: size.h < 0 ? -size.h : size.h,
      }}
    ></div>
  );

  return (
    <div>
      <div
        ref={selectionRef}
        draggable={false}
        onMouseDown={(e: React.MouseEvent) => {
          if (e.target !== e.currentTarget) return;
          const rect = selectionRef.current?.getBoundingClientRect();
          selectionStart.x = e.pageX - (rect?.left || 0);
          selectionStart.y = e.pageY - (rect?.top || 0);
          onMouseDown(e, onDrag);
        }}
        style={
          slide.background.type === "picture"
            ? {
                backgroundImage: `url(${slide.background.src})`,
                backgroundSize: `${width}px ${height}px`,
                width,
                height,
              }
            : { backgroundColor: slide.background.src, width, height }
        }
      >
        {selection}
        {slideObjects}
      </div>
    </div>
  );
}

export default MainSlide;
