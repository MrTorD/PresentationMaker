import { addSlide } from "../../stock/functions.ts";
import { dispatch } from "../../stock/Presentation.js";
import type { Presentation } from "../../stock/types.js";
import styles from "./WorkingArea.module.css";
import MainSlide from "./MainSlide/MainSlide.tsx";

type WorkingAreaProps = {
  presentation: Presentation;
  width: number;
  height: number;
};

function WorkingArea(props: WorkingAreaProps) {
  const p = props.presentation;
  const width = props.width;
  const height = props.height;

  const slide = p.slides[p.mainSlide.index];

  return (
    <div className={styles["working-area"]} style={{ width, height }}>
      <div
        className={styles["main-slide"]}
        style={{ width: p.mainSlide.width, height: p.mainSlide.height }}
      >
        {!slide ? (
          <div
            className={styles["create-slide"]}
            style={{ width: p.mainSlide.width, height: p.mainSlide.height }}
            onClick={() => dispatch(addSlide)}
          >
            Создать слайд
          </div>
        ) : (
          <MainSlide
            presentation={p}
            slide={slide}
            width={p.mainSlide.width}
            height={p.mainSlide.height}
          ></MainSlide>
        )}
      </div>
    </div>
  );
}
export default WorkingArea;
