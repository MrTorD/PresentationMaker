import styles from "./Borders.module.css";
import type { ImageField, TextField } from "../../../../../stock/types.js";
import {
  type onDragFunction,
  type Size,
} from "../../../../../stock/useDragAndDrop.js";
import { dispatch } from "../../../../../stock/Presentation.js";
import {
  addObjectToSelection,
  removeObjectFromSelection,
} from "../../../../../stock/functions.js";
import {
  defineBordersParams,
  definePointParams,
} from "./borders&dragParams.js";

type BordersProps = {
  slide: {
    id: string;
    width: number;
    height: number;
  };
  focusedObj: ImageField | TextField;
  borderSize: Size;
  onMouseDown: (
    e: React.MouseEvent<Element, MouseEvent>,
    onDrag: onDragFunction,
  ) => void;
  onDrag: onDragFunction;
  startGroupDragging: (
    e: React.MouseEvent<Element, MouseEvent>,
    onDrag: onDragFunction,
  ) => void;
};

function Borders(props: BordersProps) {
  const slide = props.slide;
  const focusedObj = props.focusedObj;
  const size = props.borderSize;
  const onMouseDown = props.onMouseDown;
  const onDrag = props.onDrag;
  const startGroupDragging = props.startGroupDragging;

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
            dispatch(addObjectToSelection, focusedObj.id, slide.id)
          }
          onBlur={() =>
            dispatch(removeObjectFromSelection, focusedObj.id, slide.id)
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
        onFocus={() => dispatch(addObjectToSelection, focusedObj.id, slide.id)}
        onBlur={() =>
          dispatch(removeObjectFromSelection, focusedObj.id, slide.id)
        }
        onMouseDown={(e: React.MouseEvent) => {
          startGroupDragging(e, onDrag);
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
