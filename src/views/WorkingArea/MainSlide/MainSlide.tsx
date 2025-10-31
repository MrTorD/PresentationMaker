import type { Slide, Presentation } from "../../../stock/types.js";
import SlideObject from "./SlideObject/SlideObject.js";
import styles from "./MainSlide.module.css";

type MainSlideProps = {
  presentation: Presentation;
  slide: Slide;
  width: number;
  height: number;
};

function MainSlide(props: MainSlideProps) {
  //TODO: Возможно сделать ограничение для объекта, чтобы он оставался в пределах слайда?
  const p = props.presentation;
  const slide = props.slide;
  const width = props.width;
  const height = props.height;

  const slideObjects = slide?.slideObjects.map((o) => (
    <SlideObject
      key={o.id}
      o={o}
      slide={{ id: slide.id, width, height }}
      isFocused={
        p.selection.objsInfo.find(
          (info) => info.objId === o.id && info.slideId === slide.id,
        ) !== undefined
      }
    ></SlideObject>
  ));

  const slideBackground = (
    <div>
      <div
        draggable={false}
        style={
          slide.background.type === "picture"
            ? {
                backgroundImage: `url(${slide.background.src})`,
                backgroundSize: `${width}px ${height}px`,
                width,
                height,
              }
            : { backgroundColor: slide.background.src, width, height }
        }
      ></div>
    </div>
  );

  return (
    <div className={styles["slide"]}>
      {slideBackground}
      {slideObjects}
    </div>
  );
}

export default MainSlide;
