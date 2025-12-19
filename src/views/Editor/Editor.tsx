import SlideList from "./SlideList/SlideList";
import ToolBar from "./ToolBar/ToolBar";
import WorkingArea from "./WorkingArea/WorkingArea";
import styles from "./Editor.module.css";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../common/store";
import {
  fetchPresentation,
  handleUndoRedoHotkeys,
  isAvalibleRedo,
  isAvalibleUndo,
} from "../../common/store/presentationSlice";
import { useDispatch } from "react-redux";
import Autosave from "../../common/Autosave";
import { useNavigate, useParams } from "react-router-dom";

function Editor() {
  const dispatch = useDispatch<AppDispatch>();
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const { id } = useParams();

  const shouldLoad = useSelector(
    (state: RootState) =>
      state.presentation == null || id != state.presentation.present.id,
  );

  useEffect(() => {
    if (!shouldLoad) return;

    const loadPresentation = async () => {
      if (id) {
        try {
          await dispatch(fetchPresentation(id)).unwrap();
        } catch (err) {
          console.log(err);
          if (err && typeof err == "object" && "code" in err)
            switch (err.code) {
              case 404:
                setError("Презентация не найдена");
                break;
              default:
                setError(`Ошибка ${err.code}`);
            }
          setError(`Презентация не найдена`);
        }
      }
    };

    loadPresentation();
  }, [dispatch, shouldLoad, id]);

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

  if (error)
    return (
      <div className={styles["error"]}>
        <p className={styles["error-text"]}>{error}</p>
        <button onClick={() => navigate("/")}>Вернуться на главную</button>
      </div>
    );
  if (!error && shouldLoad) return <p>Загрузка...</p>;

  return (
    <>
      <Autosave interval={5000} />
      <ToolBar />
      <div className={styles["editor-area"]}>
        <SlideList />
        <WorkingArea />
      </div>
    </>
  );
}

export default Editor;
