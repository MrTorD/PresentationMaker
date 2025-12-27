import { useState } from "react";
import { account, ID } from "../../../appwrite";
import { AppwriteException } from "appwrite";
import styles from "./AuthPage.module.css";
import { useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../common/store";
import { setUser } from "../../common/store/userSlice";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function AuthPage() {
  const user = useSelector((state: RootState) => state.user.user);
  const dispatch = useDispatch<AppDispatch>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate replace to="/"></Navigate>;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (isRegisterMode) {
        await account.create({ userId: ID.unique(), email, password, name });
        await account.createEmailPasswordSession({ email, password });
        const user = await account.get();
        dispatch(setUser({ user }));
      } else {
        await account.createEmailPasswordSession({ email, password });
        const user = await account.get();
        dispatch(setUser({ user }));
      }
    } catch (err) {
      if (err instanceof Error || err instanceof AppwriteException)
        setError(err.message);
    }
  };

  return (
    <div className={styles["container"]}>
      <div className={styles["form"]}>
        <h2>{isRegisterMode ? "Регистрация" : "Вход"}</h2>
        <form onSubmit={handleAuthSubmit}>
          {isRegisterMode && (
            <div>
              <input
                className={styles["input"]}
                type="text"
                value={name}
                placeholder={name === "" ? "Имя" : name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div>
            <input
              className={styles["input"]}
              type="email"
              value={email}
              placeholder={email === "" ? "Почта" : email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <input
              className={styles["input"]}
              type="password"
              value={password}
              placeholder={password === "" ? "Пароль" : password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className={styles["button"]}>
            {isRegisterMode ? "Зарегистрироваться" : "Войти"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <button
          onClick={() => setIsRegisterMode(!isRegisterMode)}
          className={styles["switch-mode"]}
        >
          {isRegisterMode
            ? "Уже есть аккаунт? Войти"
            : "Нет аккаунта? Зарегистрироваться"}
        </button>
      </div>
    </div>
  );
}

export default AuthPage;
