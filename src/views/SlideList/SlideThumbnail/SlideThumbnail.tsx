import ObjectThumbnail from "./ObjectThumbnail/ObjectThumbnail";
import type { Slide } from "../../../stock/types";
import styles from "./SlideThumbnail.module.css";
import {
  useDragAndDrop,
  type onDragFunction,
  type Size,
} from "../../../stock/useDragAndDrop";
import { forwardRef, useImperativeHandle } from "react";
import {
  addSlideToSelection,
  changeMainSlide,
  changeSlidesPosition,
} from "../../../common/store/presentationSlice";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../../common/store";

type SlideThumbnailProps = {
  selectedSlides: string[];
  slide: Slide;
  index: number;
  width: number;
  height: number;
  margin: number;
  isSelected: boolean;
  isMain: boolean;
  scale: number;
  onGroupDrag: (
    e: React.MouseEvent<Element, MouseEvent>,
    onDrag: onDragFunction,
  ) => void;
};

const SlideThumbnail = forwardRef((props: SlideThumbnailProps, ref) => {
  const {
    selectedSlides,
    slide,
    index,
    width,
    height,
    margin,
    isSelected,
    isMain,
    scale,
    onGroupDrag,
  } = props;

  const dispatch = useDispatch<AppDispatch>();

  const { size, onMouseDown } = useDragAndDrop({
    startY: margin * index,
    isResetingSize: true,
    onFinish: (newSize: Size) => {
      dispatch(
        changeSlidesPosition({
          slideIds: [slide.id],
          newIndex: index + Math.round(newSize.y / (height + margin)),
          isNewMainSlide: true,
        }),
      );
    },
  });

  useImperativeHandle(ref, () => ({
    startDrag: onMouseDown,
  }));

  const onDrag: onDragFunction = (
    delta: { x: number; y: number },
    startSize: { x: number; y: number; w: number; h: number },
  ) => {
    return {
      y: startSize.y + delta.y,
    };
  };

  const slideObjects = slide?.slideObjects.map((o) => (
    <ObjectThumbnail key={o.id} object={o} scale={scale}></ObjectThumbnail>
  ));

  const defaultStyle = { width, height };

  const pictureStyle = {
    ...defaultStyle,
    backgroundImage: `url(${slide.background.src})`,
    backgroundSize: `${width}px ${height}px`,
  };

  const colorStyle = { ...defaultStyle, backgroundColor: slide.background.src };

  // const handleClick = (e: React.MouseEvent) => {
  //   if (e.ctrlKey) {
  //     if (!isSelected && !isMain)
  //       dispatch(addSlideToSelection({ slideId: slide.id }));
  //   }
  // };

  return (
    <div
      className={styles["slide-thumbnail-container"]}
      style={{ top: size.y }}
      onMouseDown={() => dispatch(changeMainSlide({index}))}
    >
      <li
        value={index + 1}
        className={
          isSelected || isMain
            ? styles["selected-slide-thumbnail-marker"]
            : styles["slide-thumbnail-marker"]
        }
      ></li>
      <div
        className={
          isSelected || isMain
            ? styles["selected-slide-thumbnail"]
            : styles["slide-thumbnail"]
        }
        draggable={false}
        style={slide.background.type === "picture" ? pictureStyle : colorStyle}
        onMouseDown={(e: React.MouseEvent) => {
          onMouseDown(e, onDrag);
        }}
      >
        {slideObjects}
      </div>
    </div>
  );
});
SlideThumbnail.displayName = "SlideThumbnail;";

export default SlideThumbnail;
