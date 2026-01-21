import ObjectThumbnail from "./ObjectThumbnail/ObjectThumbnail";
import type { Slide } from "../../../../stock/types";
import styles from "./SlidePreview.module.css";
import {
  useDragAndDrop,
  type onDragFunction,
  type Size,
} from "../../../../stock/useDragAndDrop";
import { forwardRef, useImperativeHandle } from "react";
import {
  addSlideToSelection,
  changeMainSlide,
  removeSlideFromSelection,
} from "../../../../common/store/presentationSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../../common/store";
import { useContextMenu } from "../../../../contexts/ContextMenuContext";
import getImageProxyUrl from "../../../../stock/getProxyUrl";

type SlidePreviewProps = {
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
  onDragFinish: (id: string, index: number) => void;
};

const SlidePreview = forwardRef((props: SlidePreviewProps, ref) => {
  const {
    slide,
    index,
    width,
    height,
    margin,
    isSelected,
    isMain,
    scale,
    onGroupDrag,
    onDragFinish,
  } = props;

  const dispatch = useDispatch<AppDispatch>();
  const { onOpen } = useContextMenu();

  const { size, onMouseDown } = useDragAndDrop({
    startY: margin * index,
    isResetingSize: true,
    onFinish: (newSize: Size) => {
      const newIndex =
        index + Math.round((newSize.y - margin * index) / (height + margin));
      onDragFinish(slide.id, newIndex);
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
    backgroundImage: `url(${getImageProxyUrl(slide.background.src)})`,
    backgroundSize: `${width}px ${height}px`,
  };

  const colorStyle = { ...defaultStyle, backgroundColor: slide.background.src };

  const handleDrag = (e: React.MouseEvent) => {
    if (e.ctrlKey) {
      if (!isSelected && !isMain) {
        dispatch(addSlideToSelection({ slideId: slide.id }));
      } else if (!isMain) {
        dispatch(removeSlideFromSelection({ slideId: slide.id }));
      }
    } else {
      if (!isSelected && !isMain) onMouseDown(e, onDrag);
      else onGroupDrag(e, onDrag);
      dispatch(changeMainSlide({ index }));
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpen(e, { slide, type: "slide" });
  };

  return (
    <div
      className={styles["slide-preview-container"]}
      style={{ top: size.y }}
      onMouseDown={(e: React.MouseEvent) => handleDrag(e)}
      onContextMenu={handleContextMenu}
    >
      <li
        value={index + 1}
        className={
          isSelected || isMain
            ? styles["selected-slide-preview-marker"]
            : styles["slide-preview-marker"]
        }
      ></li>
      <div
        className={
          isSelected || isMain
            ? styles["selected-slide-preview"]
            : styles["slide-preview"]
        }
        draggable={false}
        style={slide.background.type === "picture" ? pictureStyle : colorStyle}
      >
        {slideObjects}
      </div>
    </div>
  );
});

SlidePreview.displayName = "SlidePreview";

export default SlidePreview;
