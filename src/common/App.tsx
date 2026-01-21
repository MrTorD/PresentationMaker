import { useEffect, useState } from "react";
import { account } from "../../appwrite";
import Editor from "../views/Editor/Editor";
import AuthPage from "../views/AuthPage/AuthPage";
import { useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { useDispatch } from "react-redux";
import { setUser } from "./store/userSlice";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthRequiredRoute, DataRequiredRoute } from "./routes/ProtectedRoutes";
import MainPage from "../views/MainPage/MainPage";
import Slideshow from "../views/SlideShow/SlideShow";
import TextEditorProvider from "../contexts/TextEditorProvider";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.user.user);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(false);
      return;
    }
    const getUser = async () => {
      try {
        const user = await account.get();
        dispatch(setUser({ user }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, [dispatch, user]);

  if (loading) return <p>Загрузка...</p>;

  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />

      <Route element={<AuthRequiredRoute />}>
        <Route index element={<MainPage />} />
      </Route>

      <Route element={<DataRequiredRoute />}>
        <Route path="/:id/slideshow" element={<Slideshow />} />
      </Route>

      <Route element={<AuthRequiredRoute />}>
        <Route element={<DataRequiredRoute />}>
          <Route
            path="/:id/edit"
            element={
              <TextEditorProvider>
                <Editor />
              </TextEditorProvider>
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
