import { useRef } from "react";
import { type onDragFunction } from "../../../stock/useDragAndDrop.js";
import SelectionBox, {
  type SelectionBoxDrag,
} from "./SelectionBox/SelectionBox.tsx";
import SlideObject, { type startDragFunc } from "./SlideObject/SlideObject.js";
import { useSelector } from "react-redux";
import { type RootState } from "../../../common/store/index.js";

function MainSlide() {
  const selection = useSelector(
    (state: RootState) => state.presentation.selection,
  );
  const slides = useSelector((state: RootState) => state.presentation.slides);
  const mainSlide = useSelector(
    (state: RootState) => state.presentation.mainSlide,
  );

  const selectionRef = useRef<HTMLDivElement | null>(null);
  const selectionDraggerRef = useRef<SelectionBoxDrag>(null);
  const startDragRefs = useRef(new Map<string, startDragFunc>());

  const slide = slides[mainSlide.index];
  const width = mainSlide.width;
  const height = mainSlide.height;

  const onGroupDrag = (e: React.MouseEvent, onDrag: onDragFunction) => {
    startDragRefs.current.forEach((startDrag, id) => {
      if (
        selection.objsInfo.some(
          (obj) => obj.objId === id && obj.slideId === slide.id,
        )
      ) {
        startDrag(e, onDrag);
      }
    });
  };

  const slideObjects = slide?.slideObjects.map((o) => (
    <SlideObject
      key={o.id}
      ref={(el: { startDrag: startDragFunc }) => {
        if (el) startDragRefs.current.set(o.id, el.startDrag);
        else startDragRefs.current.delete(o.id);
      }}
      o={o}
      slide={{ id: slide.id, width: mainSlide.width, height: mainSlide.height }}
      onGroupDrag={onGroupDrag}
      isFocused={
        !!selection.objsInfo.find(
          (info) => info.objId === o.id && info.slideId === slide.id,
        )
      }
    ></SlideObject>
  ));

  const onSelectionDrag = (e: React.MouseEvent) => {
    if (selectionDraggerRef.current)
      selectionDraggerRef.current.startDrag(
        e,
        selectionRef.current?.getBoundingClientRect(),
      );
  };

  return (
    <div>
      <div
        ref={selectionRef}
        draggable={false}
        onMouseDown={onSelectionDrag}
        style={
          slide.background.type === "picture"
            ? {
                backgroundImage: `url(${slide.background.src})`,
                backgroundSize: `${width}px ${height}px`,
                width,
                height,
              }
            : { backgroundColor: slide.background.src, width, height }
        }
      >
        <SelectionBox ref={selectionDraggerRef}></SelectionBox>
        {slideObjects}
      </div>
    </div>
  );
}

export default MainSlide;
