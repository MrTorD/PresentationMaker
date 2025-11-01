import type { Presentation } from "../../stock/types.ts";
import styles from "./SlideList.module.css";
import SlideThumbnail from "./SlideThumbnail/SlideThumbnail.tsx";

type SlideListProps = {
  presentation: Presentation;
};

function SlideList(props: SlideListProps) {
  //TODO: DragAndDrop для списка слайдов
  const p = props.presentation;

  const width = 300;
  const height = 200;
  const margin = 20;

  const slides = p.slides;
  const slideList = slides.map((slide) => {
    return (
      <SlideThumbnail
        key={slide.id}
        slide={slide}
        index={slides.indexOf(slide)}
        width={width}
        height={height}
        margin={margin}
        isSelected={p.slides[p.mainSlide.index].id === slide.id}
        scale={width / p.mainSlide.width}
      ></SlideThumbnail>
    );
  });

  return <ol className={styles["slide-list"]}>{slideList}</ol>;
}

export default SlideList;
