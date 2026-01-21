import { Query, type Models } from "appwrite";
import {
  account,
  createPresentation,
  deletePresentation,
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
} from "../../../appwrite";
import { useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../common/store";
import React, { useEffect, useState } from "react";
import type { Dispatch } from "redux";
import presentationSchema from "../../common/store/presentationSchema.json";
import Ajv from "ajv";
import type { Presentation } from "../../stock/types";
import styles from "./MainPage.module.css";
import { useNavigate } from "react-router-dom";
import ObjectThumbnail from "../Editor/SlideList/SlidePreview/ObjectThumbnail/ObjectThumbnail";
import { useDispatch } from "react-redux";
import { setUser } from "../../common/store/userSlice";
import { TrashIcon } from "@phosphor-icons/react";

type Row = {
  $id: string;
  Presentation: string;
  OwnerId: string;
  $updatedAt: string;
};

async function logout(dispatch: Dispatch) {
  await account.deleteSessions();
  dispatch(setUser({ user: null }));
}

function MainPage() {
  const [rows, setRows] = useState<(Models.DefaultRow | Row)[]>();

  const user = useSelector((state: RootState) => state.user.user);

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const ajv = new Ajv();
  const validatePresentation = ajv.compile(presentationSchema);

  useEffect(() => {
    const getRows = async () => {
      try {
        const response = await tablesDB.listRows({
          databaseId: VITE_APPWRITE_DATABASE_ID,
          tableId: VITE_APPWRITE_TABLE_ID,
          queries: [
            Query.equal("OwnerID", user!.$id),
            Query.orderDesc("$updatedAt"),
          ],
        });
        setRows(response.rows);
      } catch (err) {
        console.error(err);
      }
    };
    getRows();
  }, [user]);

  if (!rows) return null;

  const formatter = new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const presentations = rows.flatMap((r) => {
    const parsed = JSON.parse(r.Presentation);

    if (!validatePresentation(parsed)) return [];

    const p = { ...(parsed as Presentation), updatedAt: r.$updatedAt };
    const slide = p.slides[0];

    const pictureStyle = {
      backgroundImage: `url(${slide?.background.src})`,
      backgroundSize: "cover",
    };
    const colorStyle = {
      backgroundColor: slide?.background.src,
    };

    const slideObjects = slide?.slideObjects.map((o) => {
      return <ObjectThumbnail key={o.id} object={o} scale={0.25} />;
    });

    const preview = slide ? (
      <div
        className={styles["slide-preview"]}
        draggable={false}
        style={slide.background.type === "picture" ? pictureStyle : colorStyle}
        key={r.$id}
      >
        {slideObjects}
      </div>
    ) : (
      <div
        className={styles["slide-preview"]}
        style={{ backgroundColor: "#ffffff" }}
      ></div>
    );

    return (
      <div
        onClick={() => navigate(`/${p.id}/edit`)}
        className={styles["presentation"]}
        key={p.id}
      >
        <TrashIcon
          className={styles["delete"]}
          size={14}
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation();
            deletePresentation(r.$id);
            setRows(rows.filter((row) => row.$id !== r.$id));
          }}
        />
        {preview}
        <div className={styles["presentation-info"]}>
          <p className={styles["name"]}>{p.name}</p>
          <p className={styles["date"]}>
            Обновлено: {formatter.format(new Date(p.updatedAt))}
          </p>
        </div>
      </div>
    );
  });

  presentations.unshift(
    <div className={styles["presentation"]} draggable={false} key={"0"}>
      <div
        className={styles["slide-preview"]}
        draggable={false}
        onClick={async () => {
          if (!user) return;
          const response = await createPresentation(user?.$id);
          if (response?.$id) navigate(`/${response.$id}/edit`);
        }}
        style={{
          width: "296px",
          backgroundImage:
            "url(https://fra.cloud.appwrite.io/v1/storage/buckets/692a2712003aec1bef40/files/6945c363001689510c5e/view?project=6928caa1002d22c1906d&mode=admin)",
          backgroundSize: "55% 75%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      ></div>
      <div className={styles["presentation-info"]} style={{ height: "80px" }}>
        <p className={styles["name"]}>Новая презентация</p>
      </div>
    </div>,
  );

  return (
    <div className={styles["container"]}>
      <div className={styles["main-container"]}>
        <h2 className={styles["header"]}>Добро пожаловать, {user?.name}</h2>
        <div className={styles["presentations"]}>{presentations}</div>
        <button className={styles["logout"]} onClick={() => logout(dispatch)}>
          Выйти
        </button>
      </div>
    </div>
  );
}

export default MainPage;
