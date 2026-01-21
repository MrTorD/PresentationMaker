import SlideList from "./SlideList/SlideList";
import ToolBar from "./ToolBar/ToolBar";
import WorkingArea from "./WorkingArea/WorkingArea";
import styles from "./Editor.module.css";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../common/store";
import {
  handleUndoRedoHotkeys,
  isAvalibleRedo,
  isAvalibleUndo,
} from "../../common/store/presentationSlice";
import { useDispatch } from "react-redux";
import ContextMenu from "./ContextMenu/ContextMenu";
import ContextMenuProvider from "../../contexts/ContextMenuProvider";
import type {
  MenuPosition,
  TargetType,
} from "../../contexts/ContextMenuContext";
import ExportContainer from "./ExportContainer/ExportContainer";
import StatusBar from "./StatusBar";

export type MenuState = {
  isVisible: boolean;
  target: TargetType | null;
  position: MenuPosition | null;
};

function Editor() {
  const dispatch = useDispatch<AppDispatch>();
  const [menuState, setMenuState] = useState<MenuState>({
    isVisible: false,
    target: null,
    position: null,
  });

  const width = 1344;
  const height = 756;

  const handleMenuOpen = (position: MenuPosition, target: TargetType) => {
    setMenuState({
      isVisible: true,
      target,
      position,
    });
  };
  const handleMenuClose = () =>
    setMenuState({
      isVisible: false,
      target: null,
      position: null,
    });

  useEffect(() => {
    const handleGlobalClick = () => {
      if (menuState.isVisible) handleMenuClose();
    };

    window.addEventListener("click", handleGlobalClick);
    window.addEventListener("contextmenu", handleGlobalClick);

    return () => {
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("contextmenu", handleGlobalClick);
    };
  }, [menuState.isVisible]);

  const name = useSelector(
    (state: RootState) => state.presentation?.present.name,
  );

  const canUndo = useSelector((state: RootState) =>
    state.presentation ? isAvalibleUndo(state.presentation) : false,
  );
  const canRedo = useSelector((state: RootState) =>
    state.presentation ? isAvalibleRedo(state.presentation) : false,
  );

  useEffect(() => {
    document.title = `${name} - Presentation`;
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
    <div className={styles["container"]}>
      <ContextMenuProvider onOpen={handleMenuOpen} onClose={handleMenuClose}>
        {menuState.isVisible && menuState.position && menuState.target && (
          <ContextMenu
            position={menuState.position}
            target={menuState.target}
            onClose={handleMenuClose}
          />
        )}
        <StatusBar interval={3000} />
        <ToolBar />
        <div className={styles["editor-area"]}>
          <SlideList mainSlideW={width} mainSlideH={height} />
          <WorkingArea width={width} height={height} />
        </div>
      </ContextMenuProvider>
      <ExportContainer />
    </div>
  );
}

export default Editor;
