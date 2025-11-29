const presentationId = "1";

import "./App.css";
import { useEffect, useState } from "react";
import { account } from "../../appwrite";
import Editor from "../views/Editor/Editor";
import AuthPage from "../views/AuthPage/AuthPage";
import { useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { useDispatch } from "react-redux";
import { setUser } from "./store/userSlice";
import { fetchPresentation } from "./store/presentationSlice";

function App() {
  const user = useSelector((state: RootState) => state.user.user);
  const dispatch = useDispatch<AppDispatch>();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const user = await account.get();
        dispatch(setUser({ user }));
        dispatch(fetchPresentation(presentationId));
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, [dispatch]);

  return <>{loading ? <p>Загрузка...</p> : user ? <Editor /> : <AuthPage />}</>;
}

export default App;
