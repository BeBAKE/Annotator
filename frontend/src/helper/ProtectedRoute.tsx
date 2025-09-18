import { isAuthenticatedState } from "@/store/auth";
import { Navigate } from "react-router-dom";
import { useRecoilValue } from "recoil";

const ProtectedRoute = (
  { children }:{ children: React.ReactNode }
) => {

  const isAuthenticated = useRecoilValue(isAuthenticatedState);

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

export default ProtectedRoute