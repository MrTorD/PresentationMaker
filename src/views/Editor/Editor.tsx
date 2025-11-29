import SlideList from "./SlideList/SlideList";
import ToolBar from "./ToolBar/ToolBar";
import WorkingArea from "./WorkingArea/WorkingArea";
import styles from "./Editor.module.css";
import { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../common/store";
import {
  handleUndoRedoHotkeys,
  isAvalibleRedo,
  isAvalibleUndo,
} from "../../common/store/presentationSlice";
import { useDispatch } from "react-redux";

function Editor() {
  const dispatch = useDispatch<AppDispatch>();

  const name = useSelector(
    (state: RootState) => state.presentation.present.name,
  );

  const canUndo = useSelector((state: RootState) =>
    isAvalibleUndo(state.presentation),
  );
  const canRedo = useSelector((state: RootState) =>
    isAvalibleRedo(state.presentation),
  );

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
      <div className={styles["editor-area"]}>
        <SlideList />
        <WorkingArea />
      </div>
    </>
  );
}

export default Editor;
