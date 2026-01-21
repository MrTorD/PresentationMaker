import { useDispatch } from "react-redux";
import type {
  MenuPosition,
  TargetType,
} from "../../../contexts/ContextMenuContext";
import styles from "./ContextMenu.module.css";
import { type AppDispatch, type RootState } from "../../../common/store";
import {
  changeBackground,
  changeObjLayer,
  changeSlideOrder,
  copySlide,
  deleteObj,
  removeSlide,
} from "../../../common/store/presentationSlice";
import type React from "react";
import { useState } from "react";
import ImageUploader from "../ToolBar/CreationMenu/ImageUploader/ImageUploader";
import { useSelector } from "react-redux";

type ContextMenuProps = {
  target: TargetType;
  position: MenuPosition;
  onClose: () => void;
};

type TargetState = "highest" | "lowest";

function ContextMenu(props: ContextMenuProps) {
  const { target, position, onClose } = props;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  const state: TargetState | undefined = useSelector((state: RootState) => {
    const pressentation = state.presentation?.present;
    if (!pressentation) return;

    if (target.type === "slide") {
      const index = pressentation.slides.findIndex(
        (s) => s.id === target.slide.id,
      );
      if (index === 0) return "lowest";
      if (index === pressentation.slides.length - 1) return "highest";
      return;
    }
    if (target.type === "object") {
      const slide = pressentation.slides.find((s) => s.id === target.slideId);
      if (!slide) return;
      const index = slide.slideObjects.findIndex(
        (o) => o.id === target.object.id,
      );
      if (index === 0) return "lowest";
      if (index === slide.slideObjects.length - 1) return "highest";
      return;
    }
  });

  if (!target || !position) return null;

  const handleDelete = () => {
    if (target.type === "object")
      dispatch(deleteObj({ slideId: target.slideId, objId: target.object.id }));
    else dispatch(removeSlide({ id: target.slide.id }));
    onClose();
  };

  const onImageUpload = (result: { id: string; url: string }) => {
    if (target.type === "slide")
      dispatch(
        changeBackground({
          slideId: target.slide.id,
          src: result.url,
          type: "picture",
        }),
      );
  };

  if (target.type === "slide")
    return (
      <div
        className={styles["context-menu"]}
        style={{ left: position.x, top: position.y }}
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        <button
          className={styles["option"]}
          onClick={() => {
            dispatch(
              changeSlideOrder({
                id: target.slide.id,
                isForward: false,
                isMaximally: true,
              }),
            );
            onClose();
          }}
          disabled={state === "lowest"}
        >
          В начало
        </button>
        <button
          className={styles["option"]}
          onClick={() => {
            dispatch(
              changeSlideOrder({
                id: target.slide.id,
                isForward: true,
                isMaximally: true,
              }),
            );
            onClose();
          }}
          disabled={state === "highest"}
        >
          В конец
        </button>

        <button
          className={styles["option"]}
          onClick={() => setIsModalOpen(true)}
        >
          Изменить фон
        </button>
        <button
          className={styles["option"]}
          onClick={() => {
            dispatch(copySlide({ id: target.slide.id }));
            onClose();
          }}
        >
          Дублировать
        </button>
        <button onClick={handleDelete} className={styles["option"]}>
          Удалить
        </button>

        {isModalOpen && (
          <ImageUploader
            onUpload={onImageUpload}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </div>
    );

  return (
    <div
      className={styles["context-menu"]}
      style={{ left: position.x, top: position.y }}
      onClick={(e: React.MouseEvent) => e.stopPropagation()}
    >
      <button
        className={styles["option"]}
        disabled={state === "highest"}
        onClick={() => {
          dispatch(
            changeObjLayer({
              slideId: target.slideId,
              objId: target.object.id,
              isForward: true,
              isMaximally: false,
            }),
          );
          onClose();
        }}
      >
        На передний план
      </button>
      <button
        className={styles["option"]}
        disabled={state === "lowest"}
        onClick={() => {
          dispatch(
            changeObjLayer({
              slideId: target.slideId,
              objId: target.object.id,
              isForward: false,
              isMaximally: false,
            }),
          );
          onClose();
        }}
      >
        На задний план
      </button>
      <button
        className={styles["option"]}
        disabled={state === "highest"}
        onClick={() => {
          dispatch(
            changeObjLayer({
              slideId: target.slideId,
              objId: target.object.id,
              isForward: true,
              isMaximally: true,
            }),
          );
          onClose();
        }}
      >
        Сверху всего
      </button>
      <button
        className={styles["option"]}
        disabled={state === "lowest"}
        onClick={() => {
          dispatch(
            changeObjLayer({
              slideId: target.slideId,
              objId: target.object.id,
              isForward: false,
              isMaximally: true,
            }),
          );
          onClose();
        }}
      >
        Позади всего
      </button>
      <button onClick={handleDelete} className={styles["option"]}>
        Удалить
      </button>

      {isModalOpen && (
        <ImageUploader
          onUpload={onImageUpload}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}

export default ContextMenu;
