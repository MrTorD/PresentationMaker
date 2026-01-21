import type { PayloadAction, WritableDraft } from "@reduxjs/toolkit";
import { registerAction } from "./general";
import type { PresentationState } from "../presentationSlice";
import type { ImageField, TextField } from "../../../stock/types";

export function changeBackgroundReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slideId?: string;
    src: string;
    type: "color" | "picture";
    isAll?: boolean;
  }>,
) {
  if (!state) return;

  if (action.payload.isAll) {
    registerAction(state, [], []);
    state.present.slides.forEach((slide) => {
      slide.background = {
        src: action.payload.src,
        type: action.payload.type,
      };
    });
  } else {
    const slide = state.present.slides.find(
      (slide) => slide.id === action.payload.slideId,
    );
    if (slide) registerAction(state, [slide.id], []);
    slide!.background = {
      src: action.payload.src,
      type: action.payload.type,
    };
  }
}

export function addObjectReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slideId: string;
    object: TextField | ImageField;
  }>,
) {
  if (!state) return;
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
}

export function deleteObjReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ slideId: string; objId: string }>,
) {
  if (!state) return;

  const slide = state.present.slides.find(
    (s) => s.id === action.payload.slideId,
  );

  if (slide) {
    registerAction(
      state,
      [slide.id],
      [{ objId: action.payload.objId, slideId: slide.id }],
    );
    slide.slideObjects = slide.slideObjects.filter(
      (o) => o.id !== action.payload.objId,
    );
  }
}

export function changeObjsPositonsReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slideId: string;
    newObjs: (TextField | ImageField)[];
  }>,
) {
  if (!state) return;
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
}

export function addSlideToSelectionReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ slideId: string }>,
) {
  if (!state) return;
  state.present.selection.slidesId.push(action.payload.slideId);
}

export function removeSlideFromSelectionReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ clearAll?: boolean; slideId?: string }>,
) {
  if (!state) return;
  if (action.payload.clearAll) state.present.selection.slidesId = [];
  else
    state.present.selection.slidesId = state.present.selection.slidesId.filter(
      (id) => id !== action.payload.slideId,
    );
}

export function changeSlidesPositionsReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slidesInfos: {
      id: string;
      index: number;
    }[];
  }>,
) {
  if (!state) return;
  const slideIds = action.payload.slidesInfos.map((slideInfo) => slideInfo.id);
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

  if (modifiedSlides.some((slide) => slide.index < 0)) modifiedSlides.reverse();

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
}

export function changeSlideOrderReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    id: string;
    isForward: boolean;
    isMaximally: boolean;
  }>,
) {
  if (!state) return;
  const slides = state.present.slides;
  if (!slides) return;

  const from = slides.findIndex((s) => s.id === action.payload.id);
  if (from === -1) return;

  let to = from;

  if (action.payload.isForward) {
    to = action.payload.isMaximally
      ? slides.length - 1
      : Math.min(from + 1, slides.length - 1);
  } else {
    to = action.payload.isMaximally ? 0 : Math.max(0, from - 1);
  }

  if (to === from) return;

  registerAction(state, [action.payload.id], []);

  const [movedSlide] = slides.splice(from, 1);
  slides.splice(to, 0, movedSlide);
}
