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
  startX?: number;
  startY?: number;
  startW?: number;
  startH?: number;
  isResetingSize?: boolean;
  onFinish: (newSize: Size) => void;
};

type useDragAndDropReturn = {
  size: Size;
  onMouseDown: (e: React.MouseEvent, onDrag: onDragFunction) => void;
};

export function useDragAndDrop(args: useDragAndDropArgs): useDragAndDropReturn {
  const { startX, startY, startW, startH, isResetingSize, onFinish } = args;

  const [isDragging, setIsDragging] = useState(false);
  const onDragRef = useRef<onDragFunction | null>(null);
  const [size, setSize] = useState<Size>({
    x: startX || 0,
    y: startY || 0,
    w: startW || 0,
    h: startH || 0,
  });

  const startPos = useRef({ x: 0, y: 0 });
  const startSize = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const onFinishRef = useRef(onFinish);
  const sizeRef = useRef(size);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  useEffect(() => {
    if (isResetingSize)
      setSize({
        x: startX || 0,
        y: startY || 0,
        w: startW || 0,
        h: startH || 0,
      });
  }, [isResetingSize, isDragging, startX, startY, startW, startH]);

  useEffect(() => {
    setSize({
      x: startX || 0,
      y: startY || 0,
      w: startW || 0,
      h: startH || 0,
    });
  }, [startX, startY, startW, startH]);

  const onMouseDown = (e: React.MouseEvent, onDrag: onDragFunction) => {
    e.preventDefault();
    startSize.current = {
      x: sizeRef.current.x,
      y: sizeRef.current.y,
      w: sizeRef.current.w,
      h: sizeRef.current.h,
    };
    startPos.current = { x: e.pageX, y: e.pageY };
    setIsDragging(true);
    onDragRef.current = onDrag;
  };

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging === true && onDragRef.current) {
        const delta = {
          x: e.pageX - startPos.current.x,
          y: e.pageY - startPos.current.y,
        };
        setSize((prevSize) => {
          const newSize = onDragRef.current!(delta, startSize.current);
          return {
            ...prevSize,
            ...newSize,
          };
        });
      }
    },
    [isDragging],
  );

  const onMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      onFinishRef.current(sizeRef.current);
    }
  }, [isDragging]);

  useEffect(() => {
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [isDragging, onMouseMove, onMouseUp, isResetingSize]);

  return {
    size,
    onMouseDown,
  };
}
