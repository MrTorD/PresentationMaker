import { type Models } from "appwrite";
import {
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
} from "../../appwrite";
import type { AppStore } from "../common/store";
import type { Presentation } from "./types";

let saveInterval: number | null = null;

async function upsertPresentation(
  user: Models.User,
  presentation: Presentation,
) {
  try {
    tablesDB.upsertRow({
      databaseId: VITE_APPWRITE_DATABASE_ID,
      tableId: VITE_APPWRITE_TABLE_ID,
      rowId: presentation.id,
      data: {
        OwnerID: user.$id,
        Presentation: JSON.stringify(presentation),
      },
    });
    console.log("Презентация сохранена")
  } catch (err) {
    console.log(err);
  }
}

export function startAutosaving(store: AppStore) {
  if (saveInterval) return;

  saveInterval = setInterval(() => {
    const state = store.getState();
    const presentation = state.presentation.present;
    const user = state.user.user;
    if (user) upsertPresentation(user, presentation);
  }, 5000);
}

export function stopAutosaving() {
  if (saveInterval) {
    clearInterval(saveInterval);
    saveInterval = null;
  }
}
