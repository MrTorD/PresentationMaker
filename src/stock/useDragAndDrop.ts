import { useCallback, useEffect, useRef, useState } from "react";

export type Size = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type UpdatedSize = {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
};

export type onDragFunction = (
  delta: { x: number; y: number },
  startSize: { x: number; y: number; w: number; h: number },
) => UpdatedSize;

type useDragAndDropArgs = {
  startX: number;
  startY: number;
  startW: number;
  startH: number;
  maxX: number;
  maxY: number;
  onFinish: (newSize: Size) => void;
};

type useDragAndDropReturn = {
  size: Size;
  onMouseDown: (e: React.MouseEvent, onDrag: onDragFunction) => void;
};

export function useDragAndDrop(args: useDragAndDropArgs): useDragAndDropReturn {
  const { startX, startY, startW, startH, maxX, maxY, onFinish } = args;

  const isDragging = useRef(false);
  const onDragRef = useRef<onDragFunction | null>(null);
  const [size, setSize] = useState<Size>({
    x: startX,
    y: startY,
    w: startW,
    h: startH,
  });

  const startPos = useRef({ x: 0, y: 0 });
  const startSize = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const onMouseDown = (e: React.MouseEvent, onDrag: onDragFunction) => {
    e.preventDefault();
    startSize.current = { x: size.x, y: size.y, w: size.w, h: size.h };
    startPos.current = { x: e.clientX, y: e.clientY };
    isDragging.current = true;
    onDragRef.current = onDrag;
  };

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging.current === true && onDragRef.current) {
        const delta = {
          x: e.clientX - startPos.current.x,
          y: e.clientY - startPos.current.y,
        };
        setSize((prevSize) => {
          const newSize = onDragRef.current!(delta, startSize.current);
          if (newSize.x) newSize.x = Math.max(0, Math.min(newSize.x, maxX));
          if (newSize.y) newSize.y = Math.max(0, Math.min(newSize.y, maxY));
          return {
            ...prevSize,
            ...newSize,
          };
        });
      }
    },
    [maxX, maxY],
  );

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    setSize((finalSize) => {
      onFinishRef.current(finalSize);
      return finalSize;
    });
  }, []);

  useEffect(() => {
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  return {
    size,
    onMouseDown,
  };
}
