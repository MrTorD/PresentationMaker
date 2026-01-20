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
