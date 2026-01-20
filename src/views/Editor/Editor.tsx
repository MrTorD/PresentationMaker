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
import Autosave from "../../common/Autosave";
import ContextMenu from "./ContextMenu/ContextMenu";
import ContextMenuProvider from "../../contexts/ContextMenuProvider";
import type {
  MenuPosition,
  TargetType,
} from "../../contexts/ContextMenuContext";
import ExportContainer from "./ExportContainer/ExportContainer";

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
      <Autosave interval={5000} />
      {/* ПЕРЕДЕЛАТЬ АВТОСЕЙВ????!!! Debounce?? */}
      <ContextMenuProvider onOpen={handleMenuOpen} onClose={handleMenuClose}>
        {menuState.isVisible && menuState.position && menuState.target && (
          <ContextMenu
            position={menuState.position}
            target={menuState.target}
            onClose={handleMenuClose}
          />
        )}
        <ToolBar />
        <div className={styles["editor-area"]}>
          <SlideList />
          <WorkingArea />
        </div>
      </ContextMenuProvider>
      <ExportContainer />
    </div>
  );
}

export default Editor;
