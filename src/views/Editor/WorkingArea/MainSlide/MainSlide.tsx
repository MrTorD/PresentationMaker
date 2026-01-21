import { useRef } from "react";
import { type onDragFunction } from "../../../../stock/useDragAndDrop.ts";
import SelectionBox, {
  type SelectionBoxDrag,
} from "./SelectionBox/SelectionBox.tsx";
import SlideObject, { type startDragFunc } from "./SlideObject/SlideObject.js";
import { useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../../common/store/index.ts";
import type { ImageField, TextField } from "../../../../stock/types.ts";
import { useDispatch } from "react-redux";
import { changeObjsPositons } from "../../../../common/store/presentationSlice.ts";

type MainSlideProps = {
  width: number;
  height: number;
};
function MainSlide(props: MainSlideProps) {
  const { width, height } = props;

  const selection = useSelector(
    (state: RootState) => state.presentation!.present.selection,
  );
  const slides = useSelector(
    (state: RootState) => state.presentation!.present.slides,
  );
  const mainSlide = useSelector(
    (state: RootState) => state.presentation!.present.mainSlide,
  );

  const dispatch = useDispatch<AppDispatch>();

  const selectionRef = useRef<HTMLDivElement | null>(null);
  const selectionDraggerRef = useRef<SelectionBoxDrag>(null);
  const startDragRefs = useRef(new Map<string, startDragFunc>());
  const finalObjects = useRef<(TextField | ImageField)[]>([]);

  const slide = slides[mainSlide.index];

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

  const handleGroupDragFinish = (obj: TextField | ImageField) => {
    finalObjects.current.push(obj);
    const draggedObjs = selection.objsInfo.filter(
      (objInfo) => objInfo.slideId === slide.id,
    );

    if (finalObjects.current.length >= draggedObjs.length) {
      dispatch(
        changeObjsPositons({
          slideId: slide.id,
          newObjs: finalObjects.current,
        }),
      );
      finalObjects.current.length = 0;
    }
  };

  const slideObjects = slide?.slideObjects.map((o) => (
    <SlideObject
      key={o.id}
      ref={(el: {
        startDrag: startDragFunc;
        finalObj: TextField | ImageField;
      }) => {
        if (el) {
          startDragRefs.current.set(o.id, el.startDrag);
        } else {
          startDragRefs.current.delete(o.id);
        }
      }}
      id={o.id}
      slide={{ id: slide.id, width, height }}
      onGroupDrag={onGroupDrag}
      onDragFinish={handleGroupDragFinish}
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
