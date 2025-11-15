import { useRef } from "react";
import styles from "./SlideList.module.css";
import SlideThumbnail from "./SlideThumbnail/SlideThumbnail.tsx";
import type { startDragFunc } from "../WorkingArea/MainSlide/SlideObject/SlideObject.tsx";
import { type onDragFunction } from "../../stock/useDragAndDrop.ts";
import { useSelector } from "react-redux";
import type { RootState } from "./../../common/store/index.ts";

function SlideList() {
  const selection = useSelector(
    (state: RootState) => state.presentation.selection,
  );
  const slides = useSelector((state: RootState) => state.presentation.slides);
  const mainSlide = useSelector(
    (state: RootState) => state.presentation.mainSlide,
  );

  const width = 300;
  const height = 200;
  const margin = 20;

  const startDragRefs = useRef(new Map<string, startDragFunc>());
  const onGroupDrag = (e: React.MouseEvent, onDrag: onDragFunction) => {
    startDragRefs.current.forEach((startDrag, id) => {
      if (
        selection.slidesId.some((slideId) => slideId === id) ||
        slides[mainSlide.index].id === id
      ) {
        startDrag(e, onDrag);
      }
    });
  };

  const slideList = slides.map((slide) => {
    return (
      <SlideThumbnail
        ref={(el: { startDrag: startDragFunc }) => {
          if (el) startDragRefs.current.set(slide.id, el.startDrag);
          else startDragRefs.current.delete(slide.id);
        }}
        onGroupDrag={onGroupDrag}
        key={slide.id}
        slide={slide}
        index={slides.indexOf(slide)}
        width={width}
        height={height}
        margin={margin}
        isSelected={selection.slidesId.some((id) => id === slide.id)}
        isMain={slides[mainSlide.index].id === slide.id}
        scale={width / mainSlide.width}
      ></SlideThumbnail>
    );
  });

  return <ol className={styles["slide-list"]}>{slideList}</ol>;
}

export default SlideList;
