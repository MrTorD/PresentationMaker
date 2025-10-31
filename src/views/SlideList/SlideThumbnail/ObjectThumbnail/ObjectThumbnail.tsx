import type { ImageField, TextField } from "../../../../stock/types";
import styles from "./ObjectThumbnail.module.css";

type ObjectThumbnailProps = {
  object: ImageField | TextField;
  scale: number;
  isSelected: boolean;
};

function ObjectThumbnail(props: ObjectThumbnailProps) {
  const o = props.object;
  const scale = props.scale;
  const isSelected = props.isSelected;

  const size = { x: o.x, y: o.y, w: o.w, h: o.h };
  const defaultStyle = {
    left: `${size.x * scale}px`,
    top: `${size.y * scale}px`,
    width: `${size.w * scale}px`,
    height: `${size.h * scale}px`,
  };

  return (
    <>
      <div
        tabIndex={0}
        draggable={false}
        className={
          isSelected
            ? styles["selected-object-thumbnail"]
            : styles["object-thumbnail"]
        }
        style={{
          ...defaultStyle,
          left: (size.w < 0 ? size.x + size.w : size.x) * scale,
          top: (size.h < 0 ? size.y + size.h : size.y) * scale,
        }}
      >
        {o.type === "text" && (
          <button
            className={styles["thumbnail-content"]}
            style={{
              ...defaultStyle,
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
              ...defaultStyle,
              width: (size.w < 0 ? -size.w : size.w) * scale,
              height: (size.h < 0 ? -size.h : size.h) * scale,
              transform:
                size.w < 0 && size.h < 0
                  ? "scale(-1)"
                  : size.w < 0
                    ? "scale(-1, 1)"
                    : size.h < 0
                      ? "scale(1, -1)"
                      : "scale(1)",
            }}
          ></img>
        )}
      </div>
    </>
  );
}
export default ObjectThumbnail;
