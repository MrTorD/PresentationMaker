import { changeMainSlide } from "../../stock/functions.tsx";
import { dispatch } from "../../stock/Presentation.ts";
import type { Presentation, Slide } from "../../stock/types.tsx";
import styles from "./SlideList.module.css";

type SlideListProps = {
  presentation: Presentation;
};

function SlideList(props: SlideListProps) {
  const p = props.presentation;
  const slides: Array<Slide> = p.slides;
  const slideList = slides.map((slide) => (
    <li
      className={
        slide.id === p.slides[p.mainSlide.index]?.id
          ? styles["selected-slide"]
          : styles.slide
      }
      key={slide.id}
      onClick={() => {
        dispatch(changeMainSlide, slides.indexOf(slide), 1100, 750);
      }}
    >
      {slide.background.type === "picture" && (
        <img
          className={styles["background-min"]}
          draggable={false}
          src={slide.background.src}
          style={
            slide.id === p.slides[p.mainSlide.index]?.id
              ? {
                  borderColor: "rgba(192, 13, 0, 0.69)",
                }
              : {}
          }
        ></img>
      )}
      {slide.background.type === "color" && (
        <div
          className={styles["background-min"]}
          draggable={false}
          style={
            slide.id === p.slides[p.mainSlide.index]?.id
              ? {
                  backgroundColor: slide.background.src,
                  borderColor: "rgba(192, 13, 0, 0.69)",
                }
              : { backgroundColor: slide.background.src }
          }
        ></div>
      )}
    </li>
  ));

  return <ol className={styles["slide-list"]}>{slideList}</ol>;
}

export default SlideList;
