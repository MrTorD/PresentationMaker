import styles from "./ToolBar.module.css";
import { useDispatch } from "react-redux";
import { type AppDispatch, type RootState } from "../../common/store/index.ts";
import {
  addSlide,
  changeBackground,
  changeName,
  removeSlide,
} from "../../common/store/presentationSlice.ts";
import { useSelector } from "react-redux";

function ToolBar() {
  const dispatch = useDispatch<AppDispatch>();

  const name = useSelector((state: RootState) => state.presentation.name);
  const slides = useSelector((state: RootState) => state.presentation.slides);
  const mainSlideIndex = useSelector(
    (state: RootState) => state.presentation.mainSlide.index,
  );

  return (
    <div className={styles.toolbar}>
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
      </label>
    </div>
  );
}

export default ToolBar;
