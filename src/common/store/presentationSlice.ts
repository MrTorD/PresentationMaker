import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
// import initialPresentation from "./initialPresentation";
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
import {
  addObjectToSelectionReducer,
  editTextReducer,
  removeObjectFromSelectionReducer,
} from "./reducers/objects";
import { AppwriteException } from "appwrite";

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
} | null;

// const notNullableReducer = <T>(
//   reducer: (
//     state: NonNullable<PresentationState>,
//     action: PayloadAction<T>,
//   ) => void,
// ) => {
//   return (state: PresentationState, action: PayloadAction<T>) => {
//     if (state);
//       return reducer(state, action);
//   };
// };

const presentationSlice = createSlice({
  name: "Presentation",
  // initialState: {
  //   past: [] as ActionInfo[],
  //   present: initialPresentation,
  //   future: [] as ActionInfo[],
  // },
  initialState: null as PresentationState,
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
    removeObjectFromSelection: removeObjectFromSelectionReducer,
  },
  extraReducers(builder) {
    builder.addCase(
      fetchPresentation.fulfilled,
      (state, action: PayloadAction<Presentation | undefined>) => {
        if (action.payload) {
          return {
            present: action.payload,
            past: [],
            future: [],
          };
        }
        return state;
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

export type AppwriteError = {
  code: number;
  message: string;
};

export const fetchPresentation = createAsyncThunk<
  Presentation,
  string,
  { rejectValue: AppwriteError }
>(
  "Presentation/fetchPresentation",
  async (rowId: string, { rejectWithValue }) => {
    try {
      const presentation = await loadAndValidatePresentation(rowId);
      if (!presentation) {
        return rejectWithValue({
          code: 404,
          message: "Презентация не найдена.",
        });
      }
      return presentation;
    } catch (err) {
      if (err instanceof AppwriteException)
        return rejectWithValue({
          code: err.code,
          message: err.message,
        });
      else {
        return rejectWithValue({
          code: 500,
          message: "Произошла неизвестная ошибка.",
        });
      }
    }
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
