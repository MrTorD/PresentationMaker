import type {
  onDragFunction,
  Size,
} from "../../../../../../stock/useDragAndDrop";

type PointParams = {
  left: number;
  top: number;
  onDrag: onDragFunction;
};

export function defineBordersParams(size: Size, name: string): Size {
  const thickness = 5;

  switch (name) {
    case "top":
      return {
        x: size.x,
        y: size.y,
        w: size.w,
        h: thickness,
      };
    case "bottom":
      return {
        x: size.x,
        y: size.y + size.h,
        w: size.w,
        h: thickness,
      };
    case "right":
      return {
        x: size.x + size.w,
        y: size.y,
        w: thickness,
        h: size.h,
      };
    case "left":
      return {
        x: size.x,
        y: size.y,
        w: thickness,
        h: size.h,
      };
  }
  return {
    x: size.x,
    y: size.y,
    w: size.w,
    h: thickness,
  };
}

export function definePointParams(
  size: Size,
  name: string,
): PointParams | undefined {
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

    case "top-middle":
      onDrag = (
        delta: { x: number; y: number },
        startSize: { x: number; y: number; w: number; h: number },
      ) => {
        return {
          y: startSize.y + delta.y,
          h: startSize.h - delta.y,
        };
      };
      return { left: size.x + size.w / 2, top: size.y, onDrag };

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

    case "bot-middle":
      onDrag = (
        delta: { x: number; y: number },
        startSize: { x: number; y: number; w: number; h: number },
      ) => {
        return {
          h: startSize.h + delta.y,
        };
      };
      return { left: size.x + size.w / 2, top: size.y + size.h, onDrag };

    case "left":
      onDrag = (delta: { x: number; y: number }, startSize: Size) => {
        return {
          x: startSize.x + delta.x,
          w: startSize.w - delta.x,
        };
      };
      return { left: size.x, top: size.y + size.h / 2, onDrag };

    case "right":
      onDrag = (delta: { x: number; y: number }, startSize: Size) => {
        return {
          w: startSize.w + delta.x,
        };
      };
      return { left: size.x + size.w, top: size.y + size.h / 2, onDrag };

    case "rotate":
      onDrag = (delta: { x: number; y: number }) => {
        return {
          angle: (180 / Math.PI) * Math.atan2(delta.y, delta.x),
        };
      };
      return { left: size.x + size.w / 2, top: size.y - 30, onDrag };

    default:
      return undefined;
  }
}
