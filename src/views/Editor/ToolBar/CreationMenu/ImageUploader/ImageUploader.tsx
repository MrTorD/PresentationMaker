import { FileArrowUpIcon, LinkIcon, XIcon } from "@phosphor-icons/react";
import styles from "./ImageUploader.module.css";
import { uploadImage, uploadImageByUrl } from "../../../../../../appwrite";
import { useState } from "react";

type ImageUploaderProps = {
  onUpload: (result: { id: string; url: string }) => void;
  onClose: () => void;
  children?: React.ReactNode;
};

function ImageUploader(props: ImageUploaderProps) {
  const { children, onUpload, onClose } = props;

  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (source: File | string) => {
    try {
      const result = await (typeof source === "string"
        ? uploadImageByUrl(source)
        : uploadImage(source));

      onUpload(result);
      onClose();
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    }
  };

  return (
    <div className={styles["overlay"]} onClick={onClose}>
      <div className={styles["modal"]} onClick={(e) => e.stopPropagation()}>
        <div className={styles["header"]}>
          Загрузить изображение
          <XIcon
            className={styles["close-button"]}
            onClick={onClose}
            weight="bold"
            size={20}
          />
        </div>

        <div className={styles["input-file-container"]}>
          <label className={styles["file-label"]}>
            <FileArrowUpIcon size={32} weight="bold" /> Загрузить файл
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleSubmit(file);
              }}
              hidden
            ></input>
          </label>
        </div>

        <div className={styles["divier"]}>Или</div>

        <div className={styles["input-url-container"]}>
          <label className={styles["url-label"]}>
            <LinkIcon size={32} weight="bold"></LinkIcon>
            <input
              className={styles["url-input"]}
              type="text"
              placeholder="Ссылка на изображение"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            ></input>
          </label>
        </div>

        <button
          className={styles["add-button"]}
          onClick={() => {
            if (!url) setError("Введите корректную ссылку");
            else handleSubmit(url);
          }}
        >
          Добавить
        </button>
        {children && <div className={styles["extra-content"]}>{children}</div>}
        <div className={styles["error"]}>{error}</div>
      </div>
    </div>
  );
}

export default ImageUploader;
