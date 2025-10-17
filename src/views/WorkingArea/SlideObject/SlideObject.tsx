import styles from "./SlideObject.module.css";
import type { ImageField, TextField, Object } from "../../../stock/types";
import DragPoints from "../DragPoints/DragPoints";
import type { ElementsRef } from "../WorkingArea";
import { useRef } from "react";

type SlideObjectProps = {
  o: TextField | ImageField;
  objRefs: React.RefObject<ElementsRef>;
  isFocused: boolean;
  setFocusedObject: (value: React.SetStateAction<Object | null>) => void;
  handleMouseDown: (
    e: React.MouseEvent<Element, MouseEvent>,
    id: string | null,
    w: number,
    h: number,
  ) => void;
};

function SlideObject(props: SlideObjectProps) {
  const o = props.o;
  const objRefs = props.objRefs;
  const isFocused = props.isFocused;
  const setFocusedObj = props.setFocusedObject;
  const handleMouseDown = props.handleMouseDown;

  const pointsRefs = useRef<ElementsRef>({});

  return (
    <div key={o.id}>
      {o.type === "text" && (
        <button
          className={styles["text-field"]}
          onFocus={() => setFocusedObj(o)}
          onBlur={() => setFocusedObj(null)}
          style={{
            top: o.y + "px",
            left: o.x + "px",
            font: o.font,
            fontSize: o.size,
            width: o.w,
            height: o.h,
          }}
          ref={(elm) => {
            objRefs.current[o.id] = elm;
          }}
          onMouseDown={(e: React.MouseEvent) =>
            handleMouseDown(e, o.id, o.w, o.h)
          }
        >
          {o.text}
        </button>
      )}

      {o.type === "image" && (
        <img
          draggable={false}
          tabIndex={0}
          onFocus={() => setFocusedObj(o)}
          onBlur={() => setFocusedObj(null)}
          ref={(elm) => {
            objRefs.current[o.id] = elm;
          }}
          className={styles["image-field"]}
          style={{ top: o.y + "px", left: o.x + "px", width: o.w, height: o.h }}
          src={o.src}
          onMouseDown={(e: React.MouseEvent) =>
            handleMouseDown(e, o.id, o.w, o.h)
          }
        ></img>
      )}
      {isFocused && <DragPoints focusedObj={o} refs={pointsRefs}></DragPoints>}
    </div>
  );
}

export default SlideObject;
