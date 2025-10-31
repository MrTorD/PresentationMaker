  import ObjectThumbnail from "./ObjectThumbnail/ObjectThumbnail";
  import type { Slide } from "../../../stock/types";
  import styles from "./SlideThumbnail.module.css";
  import { dispatch } from "../../../stock/Presentation";
  import { changeMainSlide, changeSlidePosition } from "../../../stock/functions";
  import {
    useDragAndDrop,
    type onDragFunction,
    type Size,
  } from "../../../stock/useDragAndDrop";

  type SlideThumbnailProps = {
    slide: Slide;
    index: number;
    width: number;
    height: number;
    margin: number;
    isSelected: boolean;
    scale: number;
  };

  function SlideThumbnail(props: SlideThumbnailProps) {
    const slide = props.slide;
    const index = props.index;
    const width = props.width;
    const height = props.height;
    const margin = props.margin;
    const isSelected = props.isSelected;
    const scale = props.scale;

    const { size, onMouseDown } = useDragAndDrop({
      startY: margin * index,
      isResetingSize: true,
      onFinish: (newSize: Size) => {
        dispatch(
          changeSlidePosition,
          slide.id,
          index + Math.round(newSize.y / (height + margin)),
          true,
        );
      },
    });

    const onDrag: onDragFunction = (
      delta: { x: number; y: number },
      startSize: { x: number; y: number; w: number; h: number },
    ) => {
      return {
        y: startSize.y + delta.y,
      };
    };

    const slideObjects = slide?.slideObjects.map((o) => (
      <ObjectThumbnail
        key={o.id}
        object={o}
        scale={scale}
        isSelected={isSelected}
      ></ObjectThumbnail>
    ));

    const defaultStyle = { width, height };

    const pictureStyle = {
      ...defaultStyle,
      backgroundImage: `url(${slide.background.src})`,
      backgroundSize: `${width}px ${height}px`,
    };

    const colorStyle = { ...defaultStyle, backgroundColor: slide.background.src };

    return (
      <div
        className={styles["slide-thumbnail-container"]}
        style={{ top: size.y }}
        onMouseDown={() => dispatch(changeMainSlide, index)}
      >
        <li
          value={index + 1}
          className={
            isSelected
              ? styles["selected-slide-thumbnail-marker"]
              : styles["slide-thumbnail-marker"]
          }
        ></li>
        <div
          className={
            isSelected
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
  }

  export default SlideThumbnail;
