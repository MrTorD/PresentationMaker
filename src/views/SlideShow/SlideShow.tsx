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

  const slidesCount = useSelector(
    (state: RootState) => state.presentation!.present.slides.length,
  );

  const slide = useSelector(
    (state: RootState) => state.presentation!.present.slides[index],
  );

  useEffect(() => {
    const root = document.getElementById("root");
    const padding = root?.style.padding || "2rem";
    console.log(root?.style.padding);

    if (root) root.style.padding = "0";
    document.documentElement.requestFullscreen();
    const handleFullscreen = () => {
      if (!document.fullscreenElement)
        navigate(`/edit/${id}`, { replace: true });
    };

    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
      root!.style.padding = padding;
    };
  }, [id, navigate]);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
          if (index + 1 == slidesCount) {
            document.exitFullscreen();
            navigate(`/edit/${id}`, { replace: true });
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
        navigate(`/edit/${id}`, { replace: true });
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

  const slideObjects = slide?.slideObjects.map((o) => (
    <ObjectThumbnail
      key={o.id}
      object={o}
      scale={clientWidth / width}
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
