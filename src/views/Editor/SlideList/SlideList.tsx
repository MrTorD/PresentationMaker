import { useRef } from "react";
import styles from "./SlideList.module.css";
import SlideThumbnail from "./SlidePreview/SlidePreview.tsx";
import type { startDragFunc } from "../WorkingArea/MainSlide/SlideObject/SlideObject.tsx";
import { type onDragFunction } from "../../../stock/useDragAndDrop.ts";
import { useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./../../../common/store/index.ts";
import { useDispatch } from "react-redux";
import {
  changeSlidesPositions,
  removeSlideFromSelection,
} from "../../../common/store/presentationSlice.ts";

type SlideListProps = {
  mainSlideW: number;
  mainSlideH: number;
};
function SlideList(props: SlideListProps) {
  const { mainSlideW, mainSlideH } = props;
  const width = 288;
  const height = 162;
  const margin = 20;

  const selection = useSelector(
    (state: RootState) => state.presentation!.present.selection,
  );
  const slides = useSelector(
    (state: RootState) => state.presentation!.present.slides,
  );
  const mainSlide = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide,
  );

  const dispatch = useDispatch<AppDispatch>();
  const startDragRefs = useRef(new Map<string, startDragFunc>());
  const finalSlidesRefs = useRef<{ id: string; index: number }[]>([]);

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

  const handleGroupDragFinish = (slideId: string, index: number) => {
    finalSlidesRefs.current.push({ id: slideId, index });

    if (finalSlidesRefs.current.length >= selection.slidesId.length + 1) {
      dispatch(
        changeSlidesPositions({ slidesInfos: [...finalSlidesRefs.current] }),
      );
      dispatch(removeSlideFromSelection({ clearAll: true }));
      finalSlidesRefs.current.length = 0;
    }
  };

  const slideList = slides.map((slide) => {
    return (
      <SlideThumbnail
        ref={(el: { startDrag: startDragFunc }) => {
          if (el) startDragRefs.current.set(slide.id, el.startDrag);
          else startDragRefs.current.delete(slide.id);
        }}
        onGroupDrag={onGroupDrag}
        onDragFinish={handleGroupDragFinish}
        key={slide.id}
        slide={slide}
        index={slides.indexOf(slide)}
        width={width}
        height={height}
        margin={margin}
        isSelected={selection.slidesId.some((id) => id === slide.id)}
        isMain={slides[mainSlide.index].id === slide.id}
        scale={Math.min(width / mainSlideW, height / mainSlideH)}
      ></SlideThumbnail>
    );
  });

  return <ol className={styles["slide-list"]}>{slideList}</ol>;
}

export default SlideList;
