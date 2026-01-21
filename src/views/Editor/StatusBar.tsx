import { type Models } from "appwrite";
import {
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
} from "../../../appwrite";
import { type AppDispatch, type RootState } from "../../common/store";
import type { Presentation } from "../../stock/types";
import { useSelector } from "react-redux";
import React, { useEffect, useMemo, useState } from "react";
import debounce from "../../stock/debounce";
import styles from "./StatusBar.module.css";
import { ArrowsClockwiseIcon, CloudCheckIcon } from "@phosphor-icons/react";
import { useDispatch } from "react-redux";
import { changeName } from "../../common/store/presentationSlice";
type StatusBarProps = {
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

function StatusBar(props: StatusBarProps) {
  const interval = props.interval;

  const dispatch = useDispatch<AppDispatch>();
  const presentation = useSelector(
    (state: RootState) => state.presentation?.present,
  );
  const user = useSelector((state: RootState) => state.user.user);

  const [isPending, setIsPending] = useState(false);
  const [inputValue, setInputValue] = useState(presentation?.name || "");

  const debouncedSave = useMemo(
    () =>
      debounce(
        (presentation: Presentation) => {
          upsertPresentation(user!, presentation);
        },
        interval,
        (isPending: boolean) => setIsPending(isPending),
      ),
    [user, interval],
  );

  useEffect(() => {
    if (!presentation || !user) return;
    debouncedSave(presentation);
  }, [presentation, user, debouncedSave]);

  useEffect(() => {
    return () => {
      if (debouncedSave.flush) debouncedSave.flush();
    };
  }, [debouncedSave]);

  const debouncedChangeName = useMemo(
    () =>
      debounce((name: string) => {
        dispatch(changeName({ name }));
      }, 1000),
    [dispatch],
  );

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setInputValue(newName);
    debouncedChangeName(newName);
  };

  return (
    <div className={styles["container"]}>
      <img src="/icon.png" className={styles["icon"]}></img>
      <input
        className={styles["input"]}
        value={inputValue}
        onChange={handleNameChange}
        placeholder="Введите название презентации..."
        spellCheck={false}
      ></input>
      <div className={styles["status-group"]}>
        {isPending ? (
          <>
            <ArrowsClockwiseIcon
              className={styles["spin"]}
              weight="bold"
              size={22}
            />
            <p className={styles["text"]}>Сохранение...</p>
          </>
        ) : (
          <CloudCheckIcon
            className={styles["success"]}
            weight="bold"
            size={22}
          />
        )}
      </div>
    </div>
  );
}

export default StatusBar;
