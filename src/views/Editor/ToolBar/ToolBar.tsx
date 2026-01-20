import styles from "./ToolBar.module.css";
import { useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../../common/store/index.ts";
import {
  changeBackground,
  isAvalibleRedo,
  isAvalibleUndo,
  redo,
  undo,
} from "../../../common/store/presentationSlice.ts";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTextEditor } from "../../../contexts/TextEditorContext.ts";
import TextEditorMenu from "./TextEditorMenu/TextEditorMenu.tsx";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import CreationMenu from "./CreationMenu/CreationMenu.tsx";
import StyleChanger from "./StyleChanger/StyleChanger.tsx";

function ToolBar() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { activeText } = useTextEditor();

  const canUndo = useSelector((state: RootState) =>
    isAvalibleUndo(state.presentation!),
  );
  const canRedo = useSelector((state: RootState) =>
    isAvalibleRedo(state.presentation!),
  );

  const id = useSelector((state: RootState) => state.presentation?.present.id);
  const name = useSelector(
    (state: RootState) => state.presentation!.present.name,
  );
  const slides = useSelector(
    (state: RootState) => state.presentation!.present.slides,
  );
  const mainSlideIndex = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide.index,
  );

  return (
    <div className={styles.toolbar}>
      <button
        className={styles.button}
        disabled={!canUndo}
        onClick={() => dispatch(undo())}
      >
        <ArrowLeftIcon
          size={16}
          color={canUndo ? "white" : "gray"}
          weight="bold"
        ></ArrowLeftIcon>
      </button>

      <button
        className={styles.button}
        disabled={!canRedo}
        onClick={() => dispatch(redo())}
      >
        <ArrowRightIcon
          size={16}
          color={canRedo ? "white" : "gray"}
          weight="bold"
        ></ArrowRightIcon>
      </button>

      <button
        className={styles.button}
        onClick={() => {
          window.dispatchEvent(new Event("EXPORT_TO_PDF"));
        }}
      >
        Экспорт в PDF
      </button>

      <StyleChanger />
      <CreationMenu />
      <TextEditorMenu text={activeText}></TextEditorMenu>

      <p className={styles["name"]}>{name}</p>

      <button
        className={styles["button"]}
        disabled={slides.length == 0}
        onClick={() => {
          if (slides.length != 0) {
            document.documentElement.requestFullscreen();
            navigate(`/${id}/slideshow`, { replace: true });
          }
        }}
      >
        Слайд-шоу
      </button>
      <button className={styles["button"]} onClick={() => navigate("/")}>
        В меню
      </button>
    </div>
  );
}

export default ToolBar;
