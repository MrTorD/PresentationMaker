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
  if (!p.slides[p.mainSlide.index]) p.mainSlide.index = p.mainSlide.index - 1;

  return (
    <>
      <ToolBar presentation={p} />
      <div className={styles["working-space"]}>
        <SlideList presentation={p} />
        <WorkingArea
          slide={p.slides[p.mainSlide.index]}
          width={p.mainSlide.width}
          height={p.mainSlide.height}
        />
      </div>
    </>
  );
}

export default App;
