import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../common/store";
import styles from "./Slideshow.module.css";
import ObjectThumbnail from "../Editor/SlideList/SlidePreview/ObjectThumbnail/ObjectThumbnail";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Slideshow() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [index, setIndex] = useState(0);

  const id = useSelector((state: RootState) => state.presentation!.present.id);
  const width = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide.width,
  );
  const height = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide.height,
  );

  const slidesCount = useSelector(
    (state: RootState) => state.presentation!.present.slides.length,
  );

  const slide = useSelector(
    (state: RootState) => state.presentation!.present.slides[index],
  );

  useEffect(() => {
    const handleFullscreen = () => {
      if (!document.fullscreenElement)
        navigate(`/${id}/edit`, { replace: true });
    };

    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
    };
  }, [id, navigate]);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
          if (index + 1 == slidesCount) {
            navigate(`/${id}/edit`, { replace: true });
          } else setIndex(index + 1);
          break;
        case "ArrowLeft":
          if (index != 0) setIndex(index - 1);
          break;
      }
    };
    const handleClick = (e: MouseEvent) => {
      if (e.button === 0 && index + 1 == slidesCount) {
        document.exitFullscreen();
        navigate(`/${id}/edit`, { replace: true });
      } else setIndex(index + 1);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeys);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeys);
    };
  }, [dispatch, index, id, navigate, slidesCount]);

  const clientWidth = document.documentElement.clientWidth;
  const clientHeight = document.documentElement.clientHeight;

  const slideObjects = slide?.slideObjects.map((o) => (
    <ObjectThumbnail
      key={o.id}
      object={o}
      scale={Math.min(clientWidth / width, clientHeight / height)}
    ></ObjectThumbnail>
  ));

  const pictureStyle = {
    backgroundImage: `url(${slide?.background.src})`,
  };

  const colorStyle = {
    backgroundColor: slide?.background.src,
  };

  return (
    <div
      className={styles["slide-preview"]}
      draggable={false}
      style={slide.background.type === "picture" ? pictureStyle : colorStyle}
    >
      {slideObjects}
    </div>
  );
}

export default Slideshow;
