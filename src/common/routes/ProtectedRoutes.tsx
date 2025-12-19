import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "../store";

function AuthRequiredRoute() {
  const user = useSelector((state: RootState) => state.user.user);

  if (!user) return <Navigate replace to="/login"></Navigate>;

  return <Outlet />;
}

function PresentationRequiredRoute() {
  const presentation = useSelector((state: RootState) => state.presentation);

  if (!presentation) return <Navigate replace to="/edit"></Navigate>;

  return <Outlet />;
}

export { AuthRequiredRoute, PresentationRequiredRoute };
