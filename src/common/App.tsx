import "./App.css";
import SlideList from "../views/SlideList";
import ToolBar from "../views/ToolBar";
import WorkingArea from "../views/WorkingArea";
import styles from "./App.module.css";
import type { Presentation } from "../stock/types";

type PresentationProps = {
  presentation: Presentation;
};

function App(props: PresentationProps) {
  const p = props.presentation;
  const mainSlideProps = p.mainSlide;
  mainSlideProps.slideId =
    p.slides.find((slide) => slide.id == mainSlideProps.slideId)?.id ??
    p.slides[0]?.id;

  return (
    <>
      <ToolBar presentation={p} />
      <div className={styles["working-space"]}>
        <SlideList presentation={p} />
        <WorkingArea
          slide={
            p.slides.find((slide) => slide.id == mainSlideProps.slideId) ??
            p.slides[0]
          }
          width={mainSlideProps.width}
          height={mainSlideProps.height}
        />
      </div>
    </>
  );
}

export default App;
