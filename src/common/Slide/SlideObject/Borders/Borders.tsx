import styles from "./Borders.module.css";
import type { ImageField, TextField } from "../../../../stock/types.js";
import {
  type onDragFunction,
  type Size,
} from "../../../../stock/useDragAndDrop.js";
import { dispatch } from "../../../../stock/Presentation.js";
import {
  addObjectToSelection,
  removeObjectFromSelection,
} from "../../../../stock/functions.js";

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
};

function Borders(props: BordersProps) {
  const slide = props.slide;
  const focusedObj = props.focusedObj;
  const size = props.borderSize;
  const onMouseDown = props.onMouseDown;
  const onDrag = props.onDrag;

  if (focusedObj == null) return;

  const pointsNames = ["top-left", "top-right", "bot-left", "bot-right"];
  const points = pointsNames.map((p) => {
    const pointProps = definePointProps(size, p);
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
    const bProps = defineBordersProps(size, b);
    return (
      <div
        key={b}
        tabIndex={0}
        className={styles["border"]}
        onFocus={() => dispatch(addObjectToSelection, focusedObj.id, slide.id)}
        onBlur={() =>
          dispatch(removeObjectFromSelection, focusedObj.id, slide.id)
        }
        onMouseDown={(e: React.MouseEvent) => onMouseDown(e, onDrag)}
        style={{
          height: bProps.h,
          width: bProps.w,
          left: bProps.x,
          top: bProps.y,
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

type PointProps = {
  left: number;
  top: number;
  onDrag: onDragFunction;
};

function definePointProps(size: Size, name: string): PointProps | undefined {
  let onDrag: onDragFunction;
  switch (name) {
    case "top-left":
      onDrag = (
        delta: { x: number; y: number },
        startSize: { x: number; y: number; w: number; h: number },
      ) => {
        return {
          x: startSize.x + delta.x,
          y: startSize.y + delta.y,
          w: startSize.w - delta.x,
          h: startSize.h - delta.y,
        };
      };
      return { left: size.x, top: size.y, onDrag };

    case "top-right":
      onDrag = (
        delta: { x: number; y: number },
        startSize: { x: number; y: number; w: number; h: number },
      ) => {
        return {
          y: startSize.y + delta.y,
          w: startSize.w + delta.x,
          h: startSize.h - delta.y,
        };
      };
      return { left: size.x + size.w, top: size.y, onDrag };

    case "bot-left":
      onDrag = (
        delta: { x: number; y: number },
        startSize: { x: number; y: number; w: number; h: number },
      ) => {
        return {
          x: startSize.x + delta.x,
          w: startSize.w - delta.x,
          h: startSize.h + delta.y,
        };
      };
      return { left: size.x, top: size.y + size.h, onDrag };

    case "bot-right":
      onDrag = (
        delta: { x: number; y: number },
        startSize: { x: number; y: number; w: number; h: number },
      ) => {
        return {
          w: startSize.w + delta.x,
          h: startSize.h + delta.y,
        };
      };
      return { left: size.x + size.w, top: size.y + size.h, onDrag };
    default:
      return undefined;
  }
}

type BorderProps = {
  x: number;
  y: number;
  w: number;
  h: number;
};
function defineBordersProps(size: Size, name: string): BorderProps {
  //TODO: Избавиться от константной 5ки
  switch (name) {
    case "top":
      return { x: size.x, y: size.y, w: size.w, h: 5 };
    case "bottom":
      return {
        x: size.x,
        y: size.y + size.h,
        w: size.w,
        h: 5,
      };
    case "right":
      return {
        x: size.x + size.w,
        y: size.y,
        w: 5,
        h: size.h,
      };
    case "left":
      return { x: size.x, y: size.y, w: 5, h: size.h };
  }
  return { x: size.x, y: size.y, w: size.w, h: 5 };
}

export default Borders;
