import "./App.css";
import SlideList from "../views/SlideList/SlideList";
import ToolBar from "../views/ToolBar/ToolBar";
import WorkingArea from "../views/WorkingArea/WorkingArea";
import styles from "./App.module.css";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "./store/index";
import { useDispatch } from "react-redux";
import { changeMainSlide } from "./store/presentationSlice";

function App() {
  const name = useSelector((state: RootState) => state.presentation.name);
  const slides = useSelector((state: RootState) => state.presentation.slides);
  const mainSlide = useSelector(
    (state: RootState) => state.presentation.mainSlide,
  );

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    document.title = name + " - Presentation";
  }, [name]);

  let newMainSlideIndex = mainSlide.index;

  while (!slides[newMainSlideIndex] && newMainSlideIndex > 0) {
    newMainSlideIndex--;
  }

  if (newMainSlideIndex !== mainSlide.index)
    dispatch(changeMainSlide({ index: newMainSlideIndex }));
  return (
    <>
      <ToolBar />
      <div className={styles["working-area"]}>
        <SlideList />
        <WorkingArea />
      </div>
    </>
  );
}

export default App;
