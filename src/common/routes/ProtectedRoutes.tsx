import { useSelector } from "react-redux";
import { Navigate, Outlet, useNavigate, useParams } from "react-router-dom";
import { type AppDispatch, type RootState } from "../store";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchPresentation } from "../store/presentationSlice";
import styles from "./ProtectedRoutes.module.css";

function AuthRequiredRoute() {
  const user = useSelector((state: RootState) => state.user.user);

  if (!user) return <Navigate replace to="/login" />;

  return <Outlet />;
}

function DataRequiredRoute() {
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const isLoaded = useSelector(
    (state: RootState) =>
      state.presentation != null && id == state.presentation.present.id,
  );

  useEffect(() => {
    if (isLoaded) return;

    const loadPresentation = async () => {
      setError(null);
      if (id) {
        try {
          await dispatch(fetchPresentation(id)).unwrap();
        } catch (err) {
          console.error(err);
          if (err && typeof err == "object" && "code" in err)
            switch (err.code) {
              case 404:
                setError("Презентация не найдена");
                break;
              default:
                setError(`Ошибка ${err.code}`);
            }
        }
      }
    };

    loadPresentation();
  }, [dispatch, isLoaded, id]);

  if (error) {
    return (
      <div className={styles["error"]}>
        <p className={styles["error-text"]}>{error}</p>
        <button onClick={() => navigate("/")}>Вернуться на главную</button>
      </div>
    );
  }

  if (!error && !isLoaded) {
    return <p className={styles["error"]}>Загрузка...</p>;
  }
  return <Outlet />;
}

export { AuthRequiredRoute, DataRequiredRoute };
