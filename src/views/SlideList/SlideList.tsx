import SlideView from "../../common/Slide/SlideView.tsx";
import { changeMainSlide } from "../../stock/functions.tsx";
import { dispatch } from "../../stock/Presentation.ts";
import type { Presentation } from "../../stock/types.tsx";
import styles from "./SlideList.module.css";

type SlideListProps = {
  presentation: Presentation;
};

function SlideList(props: SlideListProps) {
  const p = props.presentation;

  const width = 300;
  const height = 200;

  const selection = p.selection;
  const slides = p.slides;
  const slideList = slides.map((slide) => (
    <li
      className={
        slide.id === p.slides[p.mainSlide.index]?.id
          ? styles["selected-slide"]
          : styles.slide
      }
      key={slide.id}
      onClick={() => {
        dispatch(changeMainSlide, slides.indexOf(slide));
      }}
    >
      <div className={styles["temp"]}>
        <SlideView
          slide={slide}
          selection={selection}
          width={width}
          height={height}
          scale={width / p.mainSlide.width}
          isThumbnail={true}
        ></SlideView>
      </div>
    </li>
  ));

  return <ol className={styles["slide-list"]}>{slideList}</ol>;
}

export default SlideList;
