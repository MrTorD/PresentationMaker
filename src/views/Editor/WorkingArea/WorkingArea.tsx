import { addSlide } from "../../../common/store/presentationSlice.ts";
import styles from "./WorkingArea.module.css";
import MainSlide from "./MainSlide/MainSlide.tsx";
import { useSelector } from "react-redux";
import {
  type AppDispatch,
  type RootState,
} from "../../../common/store/index.ts";
import { useDispatch } from "react-redux";

function WorkingArea() {
  const dispatch = useDispatch<AppDispatch>();

  const slides = useSelector(
    (state: RootState) => state.presentation!.present.slides,
  );
  const mainSlide = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide,
  );

  const slide = slides[mainSlide.index];

  return (
    <div
      className={styles["working-area"]}
      style={{ width: mainSlide.width, height: mainSlide.height }}
    >
      <div
        className={styles["main-slide"]}
        style={{ width: mainSlide.width, height: mainSlide.height }}
      >
        {!slide ? (
          <div
            className={styles["create-slide"]}
            style={{ width: mainSlide.width, height: mainSlide.height }}
            onClick={() =>
              dispatch(
                addSlide({ background: { type: "color", src: "#808080" } }),
              )
            }
          >
            Создать слайд
          </div>
        ) : (
          <MainSlide></MainSlide>
        )}
      </div>
    </div>
  );
}
export default WorkingArea;
