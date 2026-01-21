import { addSlide } from "../../../common/store/presentationSlice.ts";
import styles from "./WorkingArea.module.css";
import MainSlide from "./MainSlide/MainSlide.tsx";
import { useSelector } from "react-redux";
import {
  type AppDispatch,
  type RootState,
} from "../../../common/store/index.ts";
import { useDispatch } from "react-redux";

type WorkingAreaProps = {
  width: number;
  height: number;
};

function WorkingArea(props: WorkingAreaProps) {
  const { width, height } = props;

  const dispatch = useDispatch<AppDispatch>();

  const slides = useSelector(
    (state: RootState) => state.presentation!.present.slides,
  );
  const mainSlide = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide,
  );

  const slide = slides[mainSlide.index];

  return (
    <div className={styles["working-area"]} style={{ width, height }}>
      <div className={styles["main-slide"]} style={{ width, height }}>
        {!slide ? (
          <div
            className={styles["create-slide"]}
            style={{ width, height }}
            onClick={() =>
              dispatch(addSlide({ background: { type: "color", src: "#fff" } }))
            }
          >
            Создать слайд
          </div>
        ) : (
          <MainSlide width={width} height={height}></MainSlide>
        )}
      </div>
    </div>
  );
}
export default WorkingArea;
