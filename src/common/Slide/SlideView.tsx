import type { Slide, Selection } from "../../stock/types.js";
import Thumbnail from "./Thumbnail/Thumbnail.js";
import SlideObject from "./SlideObject/SlideObject.js";
import styles from "./SlideView.module.css";

type SlideViewProps = {
  slide: Slide;
  selection: Selection;
  width: number;
  height: number;
  scale: number;
  isThumbnail: boolean;
};

function SlideView(props: SlideViewProps) {
  const slide = props.slide;
  const selection = props.selection;
  const width = props.width;
  const height = props.height;
  const scale = props.scale;
  const isThumbnail = props.isThumbnail;

  const slideObjects = slide?.slideObjects.map((o) => (
    <div key={o.id}>
      {isThumbnail ? (
        <Thumbnail object={o} scale={scale}></Thumbnail>
      ) : (
        <SlideObject
          key={o.id}
          o={o}
          slide={{ id: slide.id, width, height }}
          isFocused={
            selection.objsInfo.find(
              (info) => info.objId === o.id && info.slideId === slide.id,
            ) !== undefined
          }
        ></SlideObject>
      )}
    </div>
  ));

  return (
    <div className={isThumbnail ? styles["slide"] : ""}>
      {slide.background.type === "picture" && (
        <div
          draggable={false}
          style={{
            backgroundImage: `url(${slide.background.src})`,
            backgroundSize: `${width}px ${height}px`,
            width: width,
            height: height,
          }}
        ></div>
      )}
      {slide.background.type === "color" && (
        <div
          style={{
            backgroundColor: slide.background.src,
            width,
            height,
          }}
        ></div>
      )}
      {slideObjects}
    </div>
  );
}

export default SlideView;
