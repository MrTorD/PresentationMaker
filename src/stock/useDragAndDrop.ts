import { useEffect, useState } from "react";
import { dispatch } from "./Presentation";
import { changeObjPositon } from "./functions";
import type { ElementsRef } from "../views/WorkingArea/WorkingArea";

export function useDragAndDrop() {
  const handleMouseUp = () => {
    setProps(null);
  };

  const [props, setProps] = useState<{
    objId: string;
    elm: HTMLElement;
    shiftX: number;
    shiftY: number;
    w: number;
    h: number;
    slideId: string | null;
    objRefs: React.RefObject<ElementsRef>;
    parent: HTMLElement | null;
    setFocusedObjId: (value: React.SetStateAction<string | null>) => void;
  } | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (props === null || props.elm === null || props.parent === null) return;
      const x = e.pageX - props.parent.offsetLeft - props.shiftX;
      const y = e.pageY - props.parent.offsetTop - props.shiftY;
      const maxX = props.parent.clientWidth - props.elm.clientWidth;
      const maxY = props.parent.clientHeight - props.elm.clientHeight;

      console.log(props.parent.clientHeight, props.elm.clientHeight)

      props.setFocusedObjId(props.objId);
      dispatch(
        changeObjPositon,
        props.slideId,
        props.objId,
        Math.max(0, Math.min(x, maxX)),
        Math.max(0, Math.min(y, maxY)),
        props.w,
        props.h,
      );
    };
    if (props !== null) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [props]);

  return (
    e: React.MouseEvent,
    objId: string | null,
    w: number,
    h: number,
    slideId: string,
    objRefs: React.RefObject<ElementsRef>,
    setFocusedObjId: (value: React.SetStateAction<string | null>) => void,
  ) => {
    if (objId === null) return;
    const elm = objRefs.current[objId];
    if (elm === null) return;

    const rect = elm.getBoundingClientRect();
    const shiftX = e.clientX - rect.left;
    const shiftY = e.clientY - rect.top;

    setProps({
      objId,
      slideId,
      objRefs,
      elm,
      shiftX,
      shiftY,
      w,
      h,
      parent: elm.offsetParent as HTMLElement | null,
      setFocusedObjId,
    });
  };
}
