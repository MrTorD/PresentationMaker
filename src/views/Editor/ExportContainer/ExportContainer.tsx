import { useSelector } from "react-redux";
import styles from "./ExportContainer.module.css";
import type { RootState } from "../../../common/store";
import ObjectThumbnail from "../SlideList/SlidePreview/ObjectThumbnail/ObjectThumbnail";
import { useCallback, useEffect } from "react";
import html2pdf from "html2pdf.js";
import getImageProxyUrl from "../../../stock/getProxyUrl";

function ExportContainer() {
  const name = useSelector(
    (state: RootState) => state.presentation?.present.name,
  );
  const slides = useSelector(
    (state: RootState) => state.presentation?.present.slides,
  );

  const handleExport = useCallback(async () => {
    const element = document.getElementById("export-container");
    if (!element) return;

    const options = {
      margin: 0,
      filename: `${name}.pdf`,
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: true,
        windowWidth: 1344,
        windowHeight: element.offsetHeight,
      },
      jsPDF: {
        unit: "px",
        format: [1344, 756] as [number, number],
        orientation: "landscape" as const,
      },
      pagebreak: { mode: "css" },
    };

    try {
      await html2pdf().set(options).from(element).save();
    } catch (e) {
      console.error(e);
    }
  }, [name]);

  useEffect(() => {
    window.addEventListener("EXPORT_TO_PDF", handleExport);
    return () => {
      window.removeEventListener("EXPORT_TO_PDF", handleExport);
    };
  }, [handleExport]);
  if (!slides) return null;

  return (
    <div className={styles["export-wrapper"]}>
      <div className={styles["export-container"]} id={"export-container"}>
        {slides.map((s) => {
          const style: React.CSSProperties =
            s.background.type === "picture"
              ? {
                  backgroundImage: `url(${getImageProxyUrl(s.background.src)})`,
                  backgroundSize: "cover",
                }
              : { backgroundColor: s.background.src };
          return (
            <div key={s.id} className={styles["pdf-page"]} style={style}>
              {s.slideObjects.map((o) => (
                <div key={o.id} style={{ position: "absolute" }}>
                  <ObjectThumbnail object={o} scale={1}></ObjectThumbnail>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExportContainer;
