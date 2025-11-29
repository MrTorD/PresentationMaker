import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Models } from "appwrite";

const initialState: { user: Models.User | null } = { user: null };

const userSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<{ user: Models.User | null }>) {
      state.user = action.payload.user;
    },
  },
});

export const { setUser } = userSlice.actions;

export default userSlice.reducer;
