import { createSlice, current, type PayloadAction } from "@reduxjs/toolkit";
import initialPresentation from "./initialPresentation";
import type {
  Slide,
  Picture,
  Color,
  TextField,
  ImageField,
  Presentation,
} from "../../stock/types";
import type { AppDispatch } from ".";

type ActionInfo = {
  state: Presentation;
  modifiedSlideIds: string[];
  modifiedObjectsInfo: {
    slideId: string;
    objId: string;
  }[];
};

function registerAction(
  state: { past: ActionInfo[]; present: Presentation; future: ActionInfo[] },
  modifiedSlideIds: string[],
  modifiedObjectsInfo: { slideId: string; objId: string }[],
) {
  state.past.push({
    state: current(state.present),
    modifiedSlideIds,
    modifiedObjectsInfo,
  });
  state.future = [];
}

const uuid = crypto.randomUUID.bind(crypto);

const presentationSlice = createSlice({
  name: "Presentation",
  initialState: {
    past: [] as ActionInfo[],
    present: initialPresentation,
    future: [] as ActionInfo[],
  },
  reducers: {
    changeName(state, action: PayloadAction<{ name: string }>) {
      registerAction(state, [], []);
      state.present.name = action.payload.name;
    },

    changeMainSlide(state, action: PayloadAction<{ index: number }>) {
      state.present.mainSlide.index = action.payload.index;
    },

    addSlide(state, action: PayloadAction<{ background?: Color | Picture }>) {
      registerAction(state, [], []);
      const slide: Slide = {
        id: uuid(),
        background: action.payload.background || {
          type: "color",
          src: "#808080",
        },
        slideObjects: [],
      };
      state.present.slides.push(slide);
    },

    removeSlide(state, action: PayloadAction<{ id: string }>) {
      if (
        state.present.slides.length === state.present.mainSlide.index + 1 &&
        state.present.mainSlide.index !== 0
      )
        state.present.mainSlide.index--;
      registerAction(state, [action.payload.id], []);
      state.present.slides = state.present.slides.filter(
        (s) => s.id !== action.payload.id,
      );
    },

    changeBackground(
      state,
      action: PayloadAction<{
        slideId: string;
        src: string;
        type: "color" | "picture";
      }>,
    ) {
      const slide = state.present.slides.find(
        (slide) => slide.id === action.payload.slideId,
      );
      if (slide) registerAction(state, [slide.id], []);
      slide!.background = {
        src: action.payload.src,
        type: action.payload.type,
      };
    },

    addObject(
      state,
      action: PayloadAction<{
        slideId: string;
        object: TextField | ImageField;
      }>,
    ) {
      const slide = state.present.slides.find(
        (s) => s.id === action.payload.slideId,
      );
      if (slide) {
        registerAction(
          state,
          [slide.id],
          [{ objId: action.payload.object.id, slideId: slide.id }],
        );
        slide?.slideObjects.push(action.payload.object);
      }
    },

    deleteObj(
      state,
      action: PayloadAction<{ slideId: string; objId: string }>,
    ) {
      const slide = state.present.slides.find(
        (s) => s.id === action.payload.slideId,
      );
      if (slide)
        registerAction(
          state,
          [slide.id],
          [{ objId: action.payload.objId, slideId: slide.id }],
        );
      slide!.slideObjects = slide!.slideObjects.filter(
        (o) => o.id !== action.payload.objId,
      );
    },

    changeObjsPositons(
      state,
      action: PayloadAction<{
        slideId: string;
        newObjs: (TextField | ImageField)[];
      }>,
    ) {
      const slide = state.present.slides.find(
        (s) => s.id === action.payload.slideId,
      );

      if (!slide) return;
      const slideIndex = state.present.slides.indexOf(slide);

      const modifiedObjects = action.payload.newObjs.map((o) => ({
        objId: o.id,
        slideId: slide.id,
      }));

      registerAction(state, [slide.id], modifiedObjects);

      action.payload.newObjs.forEach((object) => {
        const obj = state.present.slides[slideIndex].slideObjects.find(
          (o) => o.id === object.id,
        );
        if (!obj) return;

        Object.assign(obj, object);
      });
    },

    editText(
      state,
      action: PayloadAction<{
        slideId: string;
        objId: string;
        newText: string;
      }>,
    ) {
      const slideObjects = state.present.slides.find(
        (s) => s.id === action.payload.slideId,
      )?.slideObjects;
      const o = slideObjects?.find(
        (o) => o.type === "text" && o.id === action.payload.objId,
      );
      if (slideObjects && o) {
        registerAction(
          state,
          [action.payload.slideId],
          [{ objId: o.id, slideId: action.payload.slideId }],
        );
        slideObjects[slideObjects.indexOf(o)] = {
          ...(o as TextField),
          text: action.payload.newText,
        };
      }
    },

    addObjectToSelection(
      state,
      action: PayloadAction<{
        slideId: string;
        clearPrevious: boolean;
        objIds: string[];
      }>,
    ) {
      const objInfos = action.payload.objIds.map((objId) => {
        return { objId, slideId: action.payload.slideId };
      });
      state.present.selection.objsInfo = action.payload.clearPrevious
        ? objInfos
        : [...state.present.selection.objsInfo, ...objInfos];
    },

    changeSlidesPositions(
      state,
      action: PayloadAction<{
        slidesInfos: {
          id: string;
          index: number;
        }[];
      }>,
    ) {
      const slideIds = action.payload.slidesInfos.map(
        (slideInfo) => slideInfo.id,
      );
      if (
        slideIds.length === 1 &&
        action.payload.slidesInfos[0].index === state.present.mainSlide.index
      )
        return;

      const firstSlide = state.present.slides.find(
        (slide) => slide.id === action.payload.slidesInfos[0].id,
      );
      if (
        slideIds.length === 1 &&
        firstSlide &&
        action.payload.slidesInfos[0].index ===
          state.present.slides.indexOf(firstSlide)
      ) {
        return;
      }

      registerAction(state, slideIds, []);
      const modifiedSlides = action.payload.slidesInfos.sort(
        (a, b) => a.index - b.index,
      );

      if (modifiedSlides.some((slide) => slide.index < 0))
        modifiedSlides.reverse();

      modifiedSlides.forEach((s) => {
        const slide = state.present.slides.find((slide) => slide.id === s.id);
        if (slide) {
          state.present.slides = state.present.slides.filter(
            (s) => s.id !== slide.id,
          );
          const newIndex = Math.max(
            0,
            Math.min(s.index, state.present.slides.length),
          );
          state.present.slides.splice(newIndex, 0, slide);
        }
      });
    },

    addSlideToSelection(state, action: PayloadAction<{ slideId: string }>) {
      state.present.selection.slidesId.push(action.payload.slideId);
    },

    removeSlideFromSelection(
      state,
      action: PayloadAction<{ clearAll?: boolean; slideId?: string }>,
    ) {
      if (action.payload.clearAll) state.present.selection.slidesId = [];
      else
        state.present.selection.slidesId =
          state.present.selection.slidesId.filter(
            (id) => id !== action.payload.slideId,
          );
    },

    removeObjectFromSelection(
      state,
      action: PayloadAction<{ slideId: string; objId: string }>,
    ) {
      state.present.selection.objsInfo.filter(
        (info) =>
          info.objId !== action.payload.objId &&
          info.slideId !== action.payload.slideId,
      );
    },

    undo(state) {
      if (state.past.length === 0) return;
      const previousState = state.past.pop()!;
      state.future.push({
        state: state.present,
        modifiedSlideIds: [
          state.present.slides[state.present.mainSlide.index].id,
        ],
        modifiedObjectsInfo: state.present.selection.objsInfo,
      });
      const newMainSlide = previousState.state.slides.find(
        (s) => s.id == previousState.modifiedObjectsInfo[0]?.slideId,
      );
      if (newMainSlide) {
        state.present.mainSlide.index =
          previousState.state.slides.indexOf(newMainSlide);
      }

      state.present = {
        ...previousState.state,
        selection: {
          objsInfo: previousState.modifiedObjectsInfo,
          slidesId: previousState.modifiedSlideIds,
        },
      };
    },

    redo(state) {
      if (state.future.length === 0) return;
      const nextState = state.future.pop()!;
      state.past.push({
        state: state.present,
        modifiedSlideIds: [
          state.present.slides[state.present.mainSlide.index].id,
        ],
        modifiedObjectsInfo: state.present.selection.objsInfo,
      });
      const newMainSlide = nextState.state.slides.find(
        (s) => s.id == nextState.modifiedObjectsInfo[0]?.slideId,
      );
      if (newMainSlide) {
        state.present.mainSlide.index =
          nextState.state.slides.indexOf(newMainSlide);
      }
      state.present = nextState.state;
    },
  },
});

export function handleUndoRedoHotkeys(
  e: KeyboardEvent,
  canUndo: boolean,
  canRedo: boolean,
  dispatch: AppDispatch,
) {
  if (e.ctrlKey && e.key === "z") {
    e.preventDefault();
    if (canUndo) dispatch(undo());
  }

  if (e.ctrlKey && e.key === "y") {
    e.preventDefault();
    if (canRedo) dispatch(redo());
  }
}

export const isAvalibleUndo = (state: {
  past: ActionInfo[];
  present: Presentation;
  future: ActionInfo[];
}) => {
  return state.past.length !== 0;
};
export const isAvalibleRedo = (state: {
  past: ActionInfo[];
  present: Presentation;
  future: ActionInfo[];
}) => {
  return state.future.length !== 0;
};

export const {
  changeName,
  changeMainSlide,
  addSlide,
  removeSlide,
  changeBackground,
  addSlideToSelection,
  removeSlideFromSelection,
  changeSlidesPositions,
  addObject,
  deleteObj,
  changeObjsPositons,
  editText,
  addObjectToSelection,
  removeObjectFromSelection,
  undo,
  redo,
} = presentationSlice.actions;

export default presentationSlice.reducer;
