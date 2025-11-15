import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import initialState from "./initialPresentation";
import type {
  Slide,
  Picture,
  Color,
  TextField,
  ImageField,
} from "../../stock/types";

const uuid = crypto.randomUUID.bind(crypto);

const presentationSlice = createSlice({
  name: "Presentation",
  initialState,
  reducers: {
    changeName(state, action: PayloadAction<{ name: string }>) {
      state.name = action.payload.name;
    },

    changeMainSlide(state, action: PayloadAction<{ index: number }>) {
      state.mainSlide.index = action.payload.index;
    },

    addSlide(state, action: PayloadAction<{ background?: Color | Picture }>) {
      const slide: Slide = {
        id: uuid(),
        background: action.payload.background || {
          type: "color",
          src: "#808080",
        },
        slideObjects: [],
      };
      state.slides.push(slide);
    },
    removeSlide(state, action: PayloadAction<{ id: string }>) {
      state.slides = state.slides.filter((s) => s.id !== action.payload.id);
    },

    changeBackground(
      state,
      action: PayloadAction<{
        slideId: string;
        src: string;
        type: "color" | "picture";
      }>,
    ) {
      const slide = state.slides.find(
        (slide) => slide.id === action.payload.slideId,
      );
      if (slide)
        slide.background = {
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
      const slide = state.slides.find((s) => s.id === action.payload.slideId);
      slide?.slideObjects.push(action.payload.object);
    },

    deleteObj(
      state,
      action: PayloadAction<{ slideId: string; objId: string }>,
    ) {
      const slide = state.slides.find((s) => s.id === action.payload.slideId);
      if (slide)
        slide.slideObjects = slide.slideObjects.filter(
          (o) => o.id !== action.payload.objId,
        );
    },

    changeObjPositon(
      state,
      action: PayloadAction<{
        slideId: string;
        objId: string;
        newPosition: { x: number; y: number; w: number; h: number };
      }>,
    ) {
      const slide = state.slides.find((s) => s.id === action.payload.slideId);
      const o = slide?.slideObjects.find((o) => o.id === action.payload.objId);
      if (slide && o)
        slide.slideObjects[slide.slideObjects.indexOf(o)] = {
          ...o,
          ...action.payload.newPosition,
        };
    },

    editText(
      state,
      action: PayloadAction<{
        slideId: string;
        objId: string;
        newText: string;
      }>,
    ) {
      const slideObjects = state.slides.find(
        (s) => s.id === action.payload.slideId,
      )?.slideObjects;
      const o = slideObjects?.find(
        (o) => o.type === "text" && o.id === action.payload.objId,
      );
      if (slideObjects && o)
        slideObjects[slideObjects.indexOf(o)] = {
          ...(o as TextField),
          text: action.payload.newText,
        };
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
      state.selection.objsInfo = action.payload.clearPrevious
        ? objInfos
        : [...state.selection.objsInfo, ...objInfos];
    },

    changeSlidesPosition(
      state,
      action: PayloadAction<{
        slideId: string;
        newIndex: number;
        isNewMainSlide: boolean;
      }>,
    ) {
      const selectedSlide = state.slides.find(
        (slide) => slide.id == action.payload.slideId,
      );
      const insertionIndex = Math.max(
        0,
        Math.min(action.payload.newIndex, state.slides.length - 1),
      );
      if (selectedSlide) {
        state.slides = state.slides.filter(
          (slide) => slide.id !== selectedSlide.id,
        );
        state.slides.splice(insertionIndex, 0, selectedSlide);
        if (action.payload.isNewMainSlide)
          state.mainSlide.index = insertionIndex;
      }
    },

    addSlideToSelection(state, action: PayloadAction<{ slideId: string }>) {
      state.selection.slidesId.push(action.payload.slideId);
    },

    removeSlideFromSelection(
      state,
      action: PayloadAction<{ clearAll?: boolean; slideId?: string }>,
    ) {
      if (action.payload.clearAll) state.selection.slidesId = [];
      else
        state.selection.slidesId = state.selection.slidesId.filter(
          (id) => id !== action.payload.slideId,
        );
    },

    removeObjectFromSelection(
      state,
      action: PayloadAction<{ slideId: string; objId: string }>,
    ) {
      state.selection.objsInfo.filter(
        (info) =>
          info.objId !== action.payload.objId &&
          info.slideId !== action.payload.slideId,
      );
    },
  },
});

export const {
  changeName,
  changeMainSlide,
  addSlide,
  removeSlide,
  changeBackground,
  addSlideToSelection,
  removeSlideFromSelection,
  changeSlidesPosition,
  addObject,
  deleteObj,
  changeObjPositon,
  editText,
  addObjectToSelection,
  removeObjectFromSelection,
} = presentationSlice.actions;

export default presentationSlice.reducer;
