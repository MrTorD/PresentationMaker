import styles from "./ToolBar.module.css";
import { useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../../common/store/index.ts";
import {
  addSlide,
  changeBackground,
  changeName,
  isAvalibleRedo,
  isAvalibleUndo,
  redo,
  removeSlide,
  undo,
} from "../../../common/store/presentationSlice.ts";
import { useSelector } from "react-redux";
import { account } from "../../../../appwrite.ts";
import { setUser } from "../../../common/store/userSlice.ts";
import type { Dispatch } from "redux";

async function logout(dispatch: Dispatch) {
  await account.deleteSessions();
  dispatch(setUser({ user: null }));
}

function ToolBar() {
  const dispatch = useDispatch<AppDispatch>();

  const canUndo = useSelector((state: RootState) =>
    isAvalibleUndo(state.presentation),
  );
  const canRedo = useSelector((state: RootState) =>
    isAvalibleRedo(state.presentation),
  );

  const name = useSelector(
    (state: RootState) => state.presentation.present.name,
  );
  const slides = useSelector(
    (state: RootState) => state.presentation.present.slides,
  );
  const mainSlideIndex = useSelector(
    (state: RootState) => state.presentation.present.mainSlide.index,
  );

  return (
    <div className={styles.toolbar}>
      <button
        className={styles.button}
        disabled={!canUndo}
        onClick={() => dispatch(undo())}
      >
        Назад
      </button>

      <button
        className={styles.button}
        disabled={!canRedo}
        onClick={() => dispatch(redo())}
      >
        Вперёд
      </button>

      <button
        className={styles.button}
        onClick={() => {
          dispatch(addSlide({}));
        }}
      >
        Добавить слайд
      </button>

      <button
        className={styles.button}
        disabled={!slides[mainSlideIndex]?.id}
        onClick={() => dispatch(removeSlide({ id: slides[mainSlideIndex].id }))}
      >
        Удалить слайд
      </button>

      <button
        className={styles.button}
        disabled={!slides[mainSlideIndex]?.id}
        onClick={() => {
          const isPicture = confirm(
            "Вы хотите изменить фон на картинку или цвет?\nОК - картинка, Отмена - цвет",
          );
          const src =
            prompt(
              isPicture ? "Введите URL картинки " : "Введите HEX код цвета",
            ) || "";
          dispatch(
            changeBackground({
              slideId: slides[mainSlideIndex].id,
              src,
              type: isPicture ? "picture" : "color",
            }),
          );
        }}
      >
        Изменить фон
      </button>
      <p className={styles["name"]}>{name}</p>
      <label className={styles.label}>
        Изменить название презентации
        <input
          className={styles.input}
          id="input"
          defaultValue={name}
          type="text"
          name="PresentationName"
        ></input>
        <button
          onClick={() =>
            dispatch(
              changeName({
                name: (document.getElementById("input") as HTMLInputElement)
                  .value,
              }),
            )
          }
        >
          Подтвердить
        </button>
        <button onClick={() => logout(dispatch)}>Выйти</button>
      </label>
    </div>
  );
}

export default ToolBar;
