import "./App.css";
import SlideList from "../views/SlideList/SlideList";
import ToolBar from "../views/ToolBar/ToolBar";
import WorkingArea from "../views/WorkingArea/WorkingArea";
import styles from "./App.module.css";
import type { Presentation } from "../stock/types";
import { useEffect } from "react";

type PresentationProps = {
  presentation: Presentation;
};

function App(props: PresentationProps) {
  const p = props.presentation;
  useEffect(() => {
    document.title = p.name + " - Presentation";
  }, [p.name]);

  if (!p.slides[p.mainSlide.index])
    p.mainSlide.index = p.slides[p.mainSlide.index - 1]
      ? (p.mainSlide.index = p.mainSlide.index - 1)
      : (p.mainSlide.index = 0);

  return (
    <>
      <ToolBar presentation={p} />
      <div className={styles["working-space"]}>
        <SlideList presentation={p} />
        <WorkingArea
          selection={p.selection}
          slide={p.slides[p.mainSlide.index]}
          width={p.mainSlide.width}
          height={p.mainSlide.height}
        />
      </div>
    </>
  );
}

export default App;
