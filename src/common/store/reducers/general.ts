import {
  current,
  type PayloadAction,
  type WritableDraft,
} from "@reduxjs/toolkit";
import type { ActionInfo, PresentationState } from "../presentationSlice";
import type { Color, Picture, Presentation, Slide } from "../../../stock/types";

export function changeNameReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ name: string }>,
) {
  if (!state) return;
  registerAction(state, [], []);
  state.present.name = action.payload.name;
}

export function changeMainSlideReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ index: number }>,
) {
  if (!state) return;
  state.present.mainSlide.index = action.payload.index;
}

export function copySlideRecuder(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ id: string }>,
) {
  if (!state) return;
  registerAction(state, [action.payload.id], []);
  const sourceSlide = state.present.slides.find(
    (slide) => slide.id === action.payload.id,
  );

  if (!sourceSlide) return;

  const index = state.present.slides.indexOf(sourceSlide);
  const copy: Slide = {
    ...sourceSlide,
    id: crypto.randomUUID(),
  };
  state.present.slides.splice(index + 1, 0, copy);
}

export function addSlideReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ background?: Color | Picture }>,
) {
  if (!state) return;
  registerAction(state, [], []);
  const slide: Slide = {
    id: crypto.randomUUID(),
    background: action.payload.background || {
      type: "color",
      src: "#fff",
    },
    slideObjects: [],
  };
  state.present.slides.push(slide);
}

export function removeSlideReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ id: string }>,
) {
  if (!state) return;
  const slideIndex = state.present.slides.findIndex(
    (s) => s.id === action.payload.id,
  );
  const currentIndex = state.present.mainSlide.index;

  if (slideIndex < currentIndex)
    state.present.mainSlide.index = currentIndex - 1;
  else if (slideIndex === currentIndex)
    state.present.mainSlide.index = Math.max(0, currentIndex - 1);

  registerAction(state, [action.payload.id], []);
  state.present.slides = state.present.slides.filter(
    (s) => s.id !== action.payload.id,
  );
}

export function undoReducer(state: WritableDraft<PresentationState>) {
  if (!state) return;
  if (state.past.length === 0) return;
  const previousState = state.past.pop()!;

  state.future.push({
    state: state.present,
    modifiedSlideIds: state.present.selection.slidesId,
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
}

export function redoReducer(state: WritableDraft<PresentationState>) {
  if (!state) return;
  if (state.future.length === 0) return;
  const nextState = state.future.pop()!;

  state.past.push({
    state: state.present,
    modifiedSlideIds: state.present.selection.slidesId,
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
}

export function registerAction(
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
