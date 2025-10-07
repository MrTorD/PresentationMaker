import { addImage, addSlide, addText, deleteObj } from "../stock/functions.js";
import { dispatch } from "../stock/Presentation.js";
import type { Slide } from "../stock/types.js";
import styles from "./WorkingArea.module.css";

type WorkingAreaProps = {
  slide?: Slide;
  width: number;
  height: number;
};

function WorkingZone(props: WorkingAreaProps) {
  const slide = props.slide;
  const width = props.width;
  const height = props.height;

  const slideObjects = slide?.slideObjects.map((o) => (
    <div key={o.id}>
      {o.type === "text" && (
        <button
          className={styles["text-field"]}
          style={{
            top: o.y + "px",
            left: o.x + "px",
            font: o.font,
            fontSize: o.size,
            width: o.w,
            height: o.h,
          }}
          onClick={() => dispatch(deleteObj, slide.id, o.id)}
        >
          {o.text}
        </button>
      )}

      {o.type === "image" && (
        <img
          className={styles["image-field"]}
          style={{ top: o.y + "px", left: o.x + "px", width: o.w, height: o.h }}
          src={o.src}
          onClick={() => dispatch(deleteObj, slide.id, o.id)}
        ></img>
      )}
    </div>
  ));

  return (
    <div className={styles["main-slide"]}>
      {slideObjects}
      {!slide ? (
        <div
          className={styles["create-slide"]}
          style={{ width, height }}
          onClick={() => dispatch(addSlide)}
        >
          Создать слайд
        </div>
      ) : slide.background.type === "picture" ? (
        <img
          onClick={(e) => {
            const elm = e.target as HTMLElement;
            const w = 300;
            const h = 200;
            const x = e.clientX - elm.getBoundingClientRect().left - w / 2;
            const y = e.clientY - elm.getBoundingClientRect().top - h / 2;
            const isText = confirm(
              "Вы хотите добавить текст?\n (ОК - для текста, Отмена - для картинки)",
            );
            if (isText) {
              dispatch(
                addText,
                slide.id,
                x,
                y,
                w,
                h,
                prompt("Введите текст", "example"),
                "Times New Roman",
                40,
              );
            } else {
              dispatch(
                addImage,
                slide.id,
                x,
                y,
                w,
                h,
                prompt("Введите URL картинки"),
              );
            }
          }}
          src={slide.background.src}
          width={width}
          height={height}
        ></img>
      ) : (
        slide.background.type === "color" && (
          <div
            onClick={(e) => {
              const elm = e.target as HTMLElement;
              const w = 300;
              const h = 200;
              const x = e.clientX - elm.getBoundingClientRect().left - w / 2;
              const y = e.clientY - elm.getBoundingClientRect().top - h / 2;
              const isText = confirm(
                "Вы хотите добавить текст?\n (ОК - для текста, Отмена - для картинки)",
              );
              if (isText) {
                dispatch(
                  addText,
                  slide.id,
                  x,
                  y,
                  w,
                  h,
                  prompt("Введите текст", "example"),
                  "Times New Roman",
                  13,
                );
              } else {
                dispatch(
                  addImage,
                  slide.id,
                  x,
                  y,
                  w,
                  h,
                  prompt("Введите URL картинки"),
                );
              }
            }}
            style={{ backgroundColor: slide.background.src, width, height }}
          ></div>
        )
      )}
    </div>
  );
}

export default WorkingZone;
