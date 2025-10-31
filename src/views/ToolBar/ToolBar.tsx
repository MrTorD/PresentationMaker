import styles from "./ToolBar.module.css";
import type { Presentation } from "../../stock/types.ts";
import { dispatch } from "../../stock/Presentation";
import {
  addSlide,
  changeBackground,
  changeName,
  removeSlide,
} from "../../stock/functions.ts";

type ToolBarProps = {
  presentation: Presentation;
};

function ToolBar(props: ToolBarProps) {
  const p = props.presentation;

  return (
    <div className={styles.toolbar}>
      <button
        className={styles.button}
        onClick={() => {
          dispatch(addSlide);
        }}
      >
        Добавить слайд
      </button>

      <button
        className={styles.button}
        disabled={!p.slides[p.mainSlide.index]?.id}
        onClick={() => dispatch(removeSlide, p.slides[p.mainSlide.index].id)}
      >
        Удалить слайд
      </button>

      <button
        className={styles.button}
        disabled={!p.slides[p.mainSlide.index]?.id}
        onClick={() => {
          const isPicture = confirm(
            "Вы хотите изменить фон на картинку или цвет?\nОК - картинка, Отмена - цвет",
          );
          dispatch(
            changeBackground,
            p.slides[p.mainSlide.index].id,
            prompt(
              isPicture ? "Введите URL картинки " : "Введите HEX код цвета",
            ),
            isPicture ? "picture" : "color",
          );
        }}
      >
        Изменить фон
      </button>
      <p className={styles["name"]}>{p.name}</p>
      <label className={styles.label}>
        Изменить название презентации
        <input
          className={styles.input}
          id="input"
          defaultValue={p.name}
          type="text"
          name="PresentationName"
        ></input>
        <button
          onClick={() =>
            dispatch(
              changeName,
              (document.getElementById("input") as HTMLInputElement).value,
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
