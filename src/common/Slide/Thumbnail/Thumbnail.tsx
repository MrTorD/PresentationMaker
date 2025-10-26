import type { ImageField, TextField } from "../../../stock/types";
import styles from "./Thumbnail.module.css";

type ThumbnailProps = {
  object: ImageField | TextField;
  scale: number;
};

function Thumbnail(props: ThumbnailProps) {
  const o = props.object;
  const scale = props.scale;

  const size = { x: o.x, y: o.y, w: o.w, h: o.h };

  return (
    <>
      <div
        tabIndex={0}
        draggable={false}
        className={styles["thumbnail"]}
        style={{
          left: `${size.x * scale}px`,
          top: `${size.y * scale}px`,
          width: `${size.w * scale}px`,
          height: `${size.h * scale}px`,
        }}
      >
        {o.type === "text" && (
          <button
            className={styles["thumbnail-content"]}
            style={{
              left: `${size.x * scale}px`,
              top: `${size.y * scale}px`,
              width: `${size.w * scale}px`,
              height: `${size.h * scale}px`,
              font: o.font,
              fontSize: o.size * scale,
            }}
          >
            {o.text}
          </button>
        )}
        {o.type === "image" && (
          <img
            src={o.src}
            tabIndex={0}
            draggable={false}
            className={styles["thumbnail-content"]}
            style={{
              left: `${size.x * scale}px`,
              top: `${size.y * scale}px`,
              width: `${size.w * scale}px`,
              height: `${size.h * scale}px`,
            }}
          ></img>
        )}
      </div>
    </>
  );
}
export default Thumbnail;
