import "./App.css";
import SlideList from "../views/SlideList/SlideList";
import ToolBar from "../views/ToolBar/ToolBar";
import WorkingArea from "../views/WorkingArea/WorkingArea";
import styles from "./App.module.css";
import { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "./store/index";
import {
  handleUndoRedoHotkeys,
  isAvalibleRedo,
  isAvalibleUndo,
} from "./store/presentationSlice";
import { useDispatch } from "react-redux";

function App() {
  const name = useSelector(
    (state: RootState) => state.presentation.present.name,
  );

  const canUndo = useSelector((state: RootState) =>
    isAvalibleUndo(state.presentation),
  );
  const canRedo = useSelector((state: RootState) =>
    isAvalibleRedo(state.presentation),
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    document.title = name + " - Presentation";
  }, [name]);

  const handleKeydown = useCallback(
    (e: KeyboardEvent) => {
      handleUndoRedoHotkeys(e, canUndo, canRedo, dispatch);
    },
    [canUndo, canRedo, dispatch],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [handleKeydown]);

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
