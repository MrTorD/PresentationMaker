import type { PayloadAction, WritableDraft } from "@reduxjs/toolkit";
import type { PresentationState } from "../presentationSlice";
import type { TextField } from "../../../stock/types";
import { registerAction } from "./general";
import type { JSONContent } from "@tiptap/react";

export function editTextReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slideId: string;
    objId: string;
    newContent: JSONContent;
  }>,
) {
  if (state === null) return;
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
      content: action.payload.newContent,
    };
  }
}

export function addObjectToSelectionReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slideId: string;
    clearPrevious: boolean;
    objIds: string[];
  }>,
) {
  if (state === null) return;
  const objInfos = action.payload.objIds.map((objId) => {
    return { objId, slideId: action.payload.slideId };
  });
  state.present.selection.objsInfo = action.payload.clearPrevious
    ? objInfos
    : [...state.present.selection.objsInfo, ...objInfos];
}

export function removeObjectFromSelectionReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{ slideId: string; objId: string }>,
) {
  if (state === null) return;
  state.present.selection.objsInfo.filter(
    (info) =>
      info.objId !== action.payload.objId &&
      info.slideId !== action.payload.slideId,
  );
}

export function changeObjLayerReducer(
  state: WritableDraft<PresentationState>,
  action: PayloadAction<{
    slideId: string;
    objId: string;
    isForward: boolean;
    isMaximally: boolean;
  }>,
) {
  if (!state) return;
  const slide = state.present.slides.find(
    (s) => s.id === action.payload.slideId,
  );
  if (!slide) return;
  const from = slide.slideObjects.findIndex(
    (o) => o.id === action.payload.objId,
  );
  if (from === -1) return;

  let to = from;

  if (action.payload.isForward) {
    to = action.payload.isMaximally
      ? slide.slideObjects.length - 1
      : Math.min(from + 1, slide.slideObjects.length - 1);
  } else {
    to = action.payload.isMaximally ? 0 : Math.max(0, from - 1);
  }

  if (to === from) return;

  registerAction(
    state,
    [],
    [{ slideId: slide.id, objId: action.payload.objId }],
  );

  const [movedObject] = slide.slideObjects.splice(from, 1);
  slide.slideObjects.splice(to, 0, movedObject);
}
