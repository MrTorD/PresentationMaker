import { type Models } from "appwrite";
import {
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
} from "../../appwrite";
import type { RootState } from "./store";
import type { Presentation } from "../stock/types";
import { useSelector } from "react-redux";
import { useEffect } from "react";

type AutosaveProps = {
  interval: number;
};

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
    console.log("Презентация сохранена.");
  } catch (err) {
    console.log(err);
  }
}

function Autosave(props: AutosaveProps) {
  const presentation = useSelector(
    (state: RootState) => state.presentation?.present,
  );
  const user = useSelector((state: RootState) => state.user.user);
  const interval = props.interval;

  useEffect(() => {
    if (!presentation || !user) return;

    const timer = setTimeout(async () => {
      console.log("Автосохранеие: ", presentation?.name);
      await upsertPresentation(user, presentation);
    }, interval);

    return () => clearTimeout(timer);
  }, [presentation, interval, user]);

  return null;
}

export default Autosave;
