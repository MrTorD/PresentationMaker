import getImageProxyUrl from "../../../../../stock/getProxyUrl";
import type { ImageField, TextField } from "../../../../../stock/types";
import type { Size } from "../../../../../stock/useDragAndDrop";
import styles from "./ObjectThumbnail.module.css";
import TextThumbnail from "./TextThumbnail/TextThumbnail";

type ObjectThumbnailProps = {
  object: ImageField | TextField;
  scale: number;
};

function ObjectThumbnail(props: ObjectThumbnailProps) {
  const o = props.object;
  const scale = props.scale;

  const size: Size = { x: o.x, y: o.y, w: o.w, h: o.h };

  const containerStyle: React.CSSProperties = {
    left: (size.w < 0 ? size.x + size.w : size.x) * scale,
    top: (size.h < 0 ? size.y + size.h : size.y) * scale,
    width: Math.abs(size.w) * scale,
    height: Math.abs(size.h) * scale,
  };

  const directionX = size.w < 0 ? -1 : 1;
  const directionY = size.h < 0 ? -1 : 1;
  return (
    <>
      <div
        tabIndex={0}
        draggable={false}
        className={styles["object-thumbnail"]}
        style={containerStyle}
      >
        {o.type === "text" && (
          <TextThumbnail content={o.content} size={size} scale={scale} />
        )}
        {o.type === "image" && (
          <img
            src={getImageProxyUrl(o.src)}
            tabIndex={0}
            draggable={false}
            className={styles["thumbnail-content"]}
            style={{
              width: "100%",
              height: "100%",
              transform: `scale(${directionX}, ${directionY})`,
            }}
          ></img>
        )}
      </div>
    </>
  );
}
export default ObjectThumbnail;
