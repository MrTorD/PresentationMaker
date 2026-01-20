import { useState } from "react";
import styles from "./CreationMenu.module.css";
import { useDispatch } from "react-redux";
import { type AppDispatch, type RootState } from "../../../../common/store";
import { CaretDownIcon } from "@phosphor-icons/react";
import {
  addObject,
  addSlide,
} from "../../../../common/store/presentationSlice";
import type { ImageField, TextField } from "../../../../stock/types";
import { useSelector } from "react-redux";
import defaultContent from "./defaultTextContent.json";
import ImageUploader from "./ImageUploader/ImageUploader";

function CreationMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const currentSlideId = useSelector((state: RootState) => {
    const p = state.presentation?.present;
    return p?.slides[p.mainSlide.index]?.id ?? null;
  });

  if (!currentSlideId) return;

  const defaultText: TextField = {
    type: "text",
    id: crypto.randomUUID(),
    x: 100,
    y: 100,
    w: 200,
    h: 120,
    content: defaultContent,
  };

  const onUpload = (result: { id: string; url: string }) => {
    const image: ImageField = {
      id: crypto.randomUUID(),
      type: "image",
      src: result.url,
      x: 200,
      y: 200,
      w: 200,
      h: 200,
    };
    dispatch(addObject({ slideId: currentSlideId, object: image }));
  };

  return (
    <div className={styles["container"]}>
      <button
        className={styles["create-button"]}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        Создать
        <CaretDownIcon weight={"bold"} size={14} />
      </button>

      {isMenuOpen && (
        <div className={styles["drop-down"]}>
          <button
            onClick={() => {
              dispatch(addSlide({}));
              setIsMenuOpen(false);
            }}
          >
            Слайд
          </button>
          <button
            onClick={() => {
              dispatch(
                addObject({ slideId: currentSlideId, object: defaultText }),
              );
              setIsMenuOpen(false);
            }}
          >
            Текст
          </button>
          <button
            onClick={() => {
              setIsModalOpen(true);
              setIsMenuOpen(false);
            }}
          >
            Изображение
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

export default CreationMenu;
