import { addSlide } from "../../stock/functions.js";
import { dispatch } from "../../stock/Presentation.js";
import type { Presentation } from "../../stock/types.js";
import styles from "./WorkingArea.module.css";
import SlideView from "../../common/Slide/SlideView.tsx";

type WorkingAreaProps = {
  presentation: Presentation;
};

function WorkingArea(props: WorkingAreaProps) {
  const p = props.presentation;

  const slide = p.slides[p.mainSlide.index];
  const width = p.mainSlide.width;
  const height = p.mainSlide.height;
  const selection = p.selection;

  return (
    <div className={styles["main-slide"]} style={{ width, height }}>
      {!slide ? (
        <div
          className={styles["create-slide"]}
          style={{ width, height }}
          onClick={() => dispatch(addSlide)}
        >
          Создать слайд
        </div>
      ) : (
        <SlideView
          slide={slide}
          selection={selection}
          width={width}
          height={height}
          scale={1}
          isThumbnail={false}
        ></SlideView>
      )}
    </div>
  );
}
export default WorkingArea;
