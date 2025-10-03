import { changeMainSlide } from "../stock/functions.tsx";
import { dispatch } from "../stock/Presentation.ts";
import type { Slide } from "../stock/types.tsx";
import styles from "./SlideList.module.css";

type SlideListProps = {
  slides: Slide[];
};

function SlideList(props: SlideListProps) {
  const slides: Array<Slide> = props.slides;
  const slideList = slides.map((slide) => (
    <li className={styles.slide} key={slide.id}>
      <button
        onClick={() => {
          dispatch(changeMainSlide, slides.indexOf(slide), 1100, 750);
        }}
      >
        {slide.background.type === "picture" && (
          <img
            className={styles["background-min-img"]}
            src={slide.background.src}
          ></img>
        )}
        {slide.background.type === "color" && (
          <div
            className={styles["background-min-color"]}
            style={{ backgroundColor: slide.background.src }}
          ></div>
        )}
      </button>
      {slides.indexOf(slide) + 1 + " слайд"}
    </li>
  ));

  return <ul className={styles["slide-list"]}>{slideList}</ul>;
}

export default SlideList;
