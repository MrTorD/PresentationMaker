import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import initialPresentation from "./initialPresentation";
import type { Presentation } from "../../stock/types";
import type { AppDispatch } from ".";
import { loadAndValidatePresentation } from "./presentationLoader";
import {
  addSlideReducer,
  changeMainSlideReducer,
  changeNameReducer,
  redoReducer,
  removeSlideReducer,
  undoReducer,
} from "./reducers/general";
import {
  addObjectReducer,
  addSlideToSelectionReducer,
  changeBackgroundReducer,
  changeObjsPositonsReducer,
  changeSlidesPositionsReducer,
  deleteObjReducer,
  removeSlideFromSelectionReducer,
} from "./reducers/slides";
import { addObjectToSelectionReducer, editTextReducer } from "./reducers/objects";

export type ActionInfo = {
  state: Presentation;
  modifiedSlideIds: string[];
  modifiedObjectsInfo: {
    slideId: string;
    objId: string;
  }[];
};

export type PresentationState = {
  past: ActionInfo[];
  present: Presentation;
  future: ActionInfo[];
};

const presentationSlice = createSlice({
  name: "Presentation",
  initialState: {
    past: [] as ActionInfo[],
    present: initialPresentation,
    future: [] as ActionInfo[],
  },
  reducers: {
    undo: undoReducer,
    redo: redoReducer,
    changeName: changeNameReducer,
    changeMainSlide: changeMainSlideReducer,

    addSlide: addSlideReducer,
    removeSlide: removeSlideReducer,
    changeBackground: changeBackgroundReducer,
    changeSlidesPositions: changeSlidesPositionsReducer,
    addSlideToSelection: addSlideToSelectionReducer,
    removeSlideFromSelection: removeSlideFromSelectionReducer,

    addObject: addObjectReducer,
    deleteObj: deleteObjReducer,
    changeObjsPositons: changeObjsPositonsReducer,
    editText: editTextReducer,
    addObjectToSelection: addObjectToSelectionReducer,
    removeObjectFromSelection: removeSlideFromSelectionReducer,
  },
  extraReducers(builder) {
    builder.addCase(
      fetchPresentation.fulfilled,
      (state, action: PayloadAction<Presentation | undefined>) => {
        if (action.payload !== undefined) {
          state.present = action.payload;
          state.past = [];
          state.future = [];
        }
      },
    );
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

export const fetchPresentation = createAsyncThunk(
  "Presentation/fetchPresentation",
  async (rowId: string) => {
    const presentation = await loadAndValidatePresentation(rowId);
    return presentation;
  },
);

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
