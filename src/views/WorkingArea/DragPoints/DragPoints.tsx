import styles from "./DragPoints.module.css";
import type { ElementsRef } from "../WorkingArea.js";
import type { Object } from "../../../stock/types.js";
import { useEffect } from "react";

type DragPointsProps = {
  refs: React.RefObject<ElementsRef>;
  focusedObj: Object | null;
};

function DragPoints(props: DragPointsProps) {
  const focusedObj = props.focusedObj;
  const pRefs = props.refs.current;

  useEffect(() => {
    Object.values(pRefs).forEach((p) => {
      if (p) p.style.display = "flex";
    });

    return () => {
      Object.values(pRefs).forEach((p) => {
        if (p) p.style.display = "none";
      });
    };
  }, [focusedObj, pRefs]);

  if (focusedObj === null) return;

  const pointsNames = ["top-left", "top-right", "bot-left", "bot-right"];
  const points = pointsNames.map((p) => {
    const coord = defineCoords(focusedObj, p);
    return (
      <div
        key={p}
        ref={(elm) => {
          pRefs[p] = elm;
        }}
        className={styles["resize-point"]}
        style={{
          left: coord.left - parseInt(styles.width) / 2 + "px",
          top: coord.top - parseInt(styles.height) / 2 + "px",
        }}
      ></div>
    );
  });
  return <>{points}</>;
}

function defineCoords(obj: Object, name: string) {
  switch (name) {
    case "top-left":
      return { left: obj.x, top: obj.y };
    case "top-right":
      return { left: obj.x + obj.w, top: obj.y };
    case "bot-left":
      return { left: obj.x, top: obj.y + obj.h };
    case "bot-right":
      return { left: obj.x + obj.w, top: obj.y + obj.h };
  }
  return { left: 0, top: 0 };
}

export default DragPoints;
