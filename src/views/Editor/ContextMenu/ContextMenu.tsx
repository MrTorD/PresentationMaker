import { useDispatch } from "react-redux";
import type {
  MenuPosition,
  TargetType,
} from "../../../contexts/ContextMenuContext";
import styles from "./ContextMenu.module.css";
import { type AppDispatch } from "../../../common/store";
import {
  changeBackground,
  deleteObj,
  removeSlide,
} from "../../../common/store/presentationSlice";
import type React from "react";
import { useState } from "react";
import ImageUploader from "../ToolBar/CreationMenu/ImageUploader/ImageUploader";

type ContextMenuProps = {
  target: TargetType;
  position: MenuPosition;
  onClose: () => void;
};
function ContextMenu(props: ContextMenuProps) {
  const { target, position, onClose } = props;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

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

  return (
    <div
      className={styles["context-menu"]}
      style={{ left: position.x, top: position.y }}
      onClick={(e: React.MouseEvent) => e.stopPropagation()}
    >
      {target.type === "slide" && (
        <button
          className={styles["option"]}
          onClick={() => setIsModalOpen(true)}
        >
          Изменить фон
        </button>
      )}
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
