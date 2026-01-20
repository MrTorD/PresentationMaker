import styles from "./Borders.module.css";
import type { ImageField, TextField } from "../../../../../../stock/types.js";
import {
  type onDragFunction,
  type Size,
} from "../../../../../../stock/useDragAndDrop.js";
import {
  defineBordersParams,
  definePointParams,
} from "./borders&dragParams.js";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../../../../common/store/index.js";
import {
  addObjectToSelection,
  removeObjectFromSelection,
} from "../../../../../../common/store/presentationSlice.js";

type BordersProps = {
  slide: {
    id: string;
    width: number;
    height: number;
  };
  focusedObj: ImageField | TextField;
  size: Size;
  onMouseDown: (
    e: React.MouseEvent<Element, MouseEvent>,
    onDrag: onDragFunction,
  ) => void;
  onDrag: onDragFunction;
  onGroupDrag: (
    e: React.MouseEvent<Element, MouseEvent>,
    onDrag: onDragFunction,
  ) => void;
};

function Borders(props: BordersProps) {
  const { slide, focusedObj, size, onMouseDown, onDrag, onGroupDrag } = props;

  const dispatch = useDispatch<AppDispatch>();

  if (focusedObj == null) return;

  const pointsNames = [
    "top-left",
    "top-right",
    "top-middle",
    "bot-left",
    "bot-right",
    "bot-middle",
    "left",
    "right",
  ];

  const points = pointsNames.map((p) => {
    const pointProps = definePointParams(size, p);
    if (pointProps)
      return (
        <div
          key={p}
          onFocus={() =>
            dispatch(
              addObjectToSelection({
                slideId: slide.id,
                objIds: [focusedObj.id],
                clearPrevious: false,
              }),
            )
          }
          onBlur={() =>
            dispatch(
              removeObjectFromSelection({
                slideId: slide.id,
                objId: focusedObj.id,
              }),
            )
          }
          className={styles["resize-point"]}
          onMouseDown={(e: React.MouseEvent) => {
            e.preventDefault();
            onMouseDown(e, pointProps.onDrag);
          }}
          style={{
            left: pointProps.left - parseInt(styles.width) / 2 + "px",
            top: pointProps.top - parseInt(styles.height) / 2 + "px",
          }}
        ></div>
      );
  });
  const bordersNames = ["top", "right", "left", "bottom"];
  const borders = bordersNames.map((b) => {
    const bProps = defineBordersParams(size, b);
    return (
      <div
        key={b}
        tabIndex={0}
        className={styles["border"]}
        onFocus={() =>
          dispatch(
            addObjectToSelection({
              slideId: slide.id,
              objIds: [focusedObj.id],
              clearPrevious: false,
            }),
          )
        }
        onBlur={() =>
          dispatch(
            removeObjectFromSelection({
              slideId: slide.id,
              objId: focusedObj.id,
            }),
          )
        }
        onMouseDown={(e: React.MouseEvent) => {
          onGroupDrag(e, onDrag);
        }}
        style={{
          left: bProps.w < 0 ? bProps.x + bProps.w : bProps.x,
          top: bProps.h < 0 ? bProps.y + bProps.h : bProps.y,
          width: bProps.w < 0 ? -bProps.w : bProps.w,
          height: bProps.h < 0 ? -bProps.h : bProps.h,
        }}
      ></div>
    );
  });

  return (
    <>
      {borders}
      {points}
    </>
  );
}

export default Borders;
