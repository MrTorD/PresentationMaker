import "./App.css";
import { useEffect, useState } from "react";
import { account } from "../../appwrite";
import Editor from "../views/Editor/Editor";
import AuthPage from "../views/AuthPage/AuthPage";
import type { Models } from "appwrite";

function App() {
  const [user, setUser] = useState<Models.User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const user = await account.get();
        setUser(user);
      } catch (err) {
        console.log(err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, []);

  return (
    <>
      {loading ? (
        <p>Загрузка...</p>
      ) : user ? (
        <Editor setUser={setUser} />
      ) : (
        <AuthPage setUser={setUser} />
      )}
    </>
  );
}

export default App;
