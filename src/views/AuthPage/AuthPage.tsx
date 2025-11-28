// src/components/AuthForms.jsx
import { useState } from "react";
import { account, ID } from "../../../appwrite";
import { AppwriteException, type Models } from "appwrite";
import styles from "./AuthPage.module.css";

type AuthPageProps = {
  setUser: React.Dispatch<React.SetStateAction<Models.User | null>>;
};

function AuthPage(props: AuthPageProps) {
  const setUser = props.setUser;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [error, setError] = useState("");

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (isRegisterMode) {
        await account.create(ID.unique(), email, password, name);
        await account.createEmailPasswordSession(email, password);
        const user = await account.get();
        setUser(user);
      } else {
        await account.createEmailPasswordSession(email, password);
        const user = await account.get();
        setUser(user);
      }
    } catch (err) {
      if (err instanceof Error || err instanceof AppwriteException)
        setError(err.message);
    }
  };

  return (
    <div className={styles["form"]}>
      <h2>{isRegisterMode ? "Регистрация" : "Вход в аккаунт"}</h2>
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
  );
}

export default AuthPage;
