import { useRef, useState } from "react";
import styles from "./StyleChanger.module.css";
import { CaretDownIcon, PlusIcon } from "@phosphor-icons/react";
import ImageUploader from "../CreationMenu/ImageUploader/ImageUploader";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../../../common/store";
import { changeBackground } from "../../../../common/store/presentationSlice";
import getImageProxyUrl from "../../../../stock/getProxyUrl";
import backgrounds from "./backgrounds";

function StyleChanger() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const colorInputRef = useRef<HTMLInputElement>(null);

  const onUpload = (result: { id: string; url: string }) => {
    dispatch(
      changeBackground({ isAll: true, src: result.url, type: "picture" }),
    );
  };

  return (
    <div className={styles["container"]}>
      <button
        className={styles["button"]}
        onClick={() => {
          setIsMenuOpen(!isMenuOpen);
        }}
      >
        Стили <CaretDownIcon weight={"bold"} size={14} />
      </button>

      {isMenuOpen && (
        <div className={styles["drop-down"]}>
          <div className={styles["backgrounds"]}>
            {backgrounds.map((background) => {
              const style: React.CSSProperties =
                background.type === "picture"
                  ? {
                      backgroundImage: `url(${getImageProxyUrl(background.src)})`,
                      backgroundSize: "cover",
                    }
                  : { backgroundColor: background.src };
              return (
                <button
                  key={background.src}
                  className={styles["background"]}
                  style={style}
                  onClick={() => {
                    dispatch(
                      changeBackground({
                        isAll: true,
                        src: background.src,
                        type: background.type,
                      }),
                    );
                    setIsMenuOpen(false);
                  }}
                />
              );
            })}
          </div>

          <div className={styles["divider"]}></div>

          <button
            className={styles["button"]}
            onMouseDown={(e) => {
              e.preventDefault();
              colorInputRef.current?.click();
              colorInputRef.current?.focus();
            }}
          >
            <PlusIcon weight="bold" size={16} /> Свой цвет
          </button>
          <input
            ref={colorInputRef}
            type="color"
            className={styles["color-input"]}
            defaultValue={"#ffffff"}
            onBlur={(e) => {
              const newColor = e.target.value;
              if (newColor)
                dispatch(
                  changeBackground({
                    isAll: true,
                    src: newColor,
                    type: "color",
                  }),
                );
              setIsMenuOpen(false);
            }}
          ></input>

          <button
            className={styles["button"]}
            onClick={() => {
              setIsModalOpen(true);
              setIsMenuOpen(false);
            }}
          >
            <PlusIcon weight="bold" size={16} /> Своё изображение
          </button>
        </div>
      )}

      {isModalOpen && (
        <ImageUploader
          onClose={() => setIsModalOpen(false)}
          onUpload={onUpload}
        />
      )}
    </div>
  );
}

export default StyleChanger;
