import { useDispatch } from "react-redux";
import {
  useDragAndDrop,
  type onDragFunction,
  type Size,
} from "../../../../../stock/useDragAndDrop";
import styles from "./SelectionBox.module.css";
import type { AppDispatch, RootState } from "../../../../../common/store";
import { addObjectToSelection } from "../../../../../common/store/presentationSlice";
import { useSelector } from "react-redux";
import { forwardRef, useImperativeHandle } from "react";

type SelectionBoxProps = object;
export type SelectionBoxDrag = {
  startDrag: (e: React.MouseEvent, rect: DOMRect | undefined) => void;
};

const selectionStart: { x: number; y: number } = { x: 0, y: 0 };

const normalize: (size: Size) => Size = (size) => {
  const newSize = { ...size };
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
  a = normalize(a);
  b = normalize(b);

  return !(
    a.x + a.w < b.x ||
    a.x > b.x + b.w ||
    a.y + a.h < b.y ||
    a.y > b.y + b.h
  );
};

const SelectionBox = forwardRef<SelectionBoxDrag | null, SelectionBoxProps>(
  (_props, ref) => {
    useImperativeHandle(ref, () => ({
      startDrag: (e: React.MouseEvent, rect: DOMRect | undefined) => {
        if (e.target === e.currentTarget) {
          selectionStart.x = e.pageX - (rect?.left || 0);
          selectionStart.y = e.pageY - (rect?.top || 0);
          onMouseDown(e, onDrag);
        }
      },
    }));

    const dispatch = useDispatch<AppDispatch>();

    const mainSlide = useSelector(
      (state: RootState) => state.presentation!.present.mainSlide,
    );
    const slides = useSelector(
      (state: RootState) => state.presentation!.present.slides,
    );

    const slide = slides[mainSlide.index];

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
        dispatch(
          addObjectToSelection({
            slideId: slide.id,
            clearPrevious: true,
            objIds: selectedIds,
          }),
        );
        (document.activeElement as HTMLElement)?.blur();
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

    return (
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
  },
);

SelectionBox.displayName = "SelectionBox";

export default SelectionBox;
