import { isAuthenticatedState } from "@/store/auth";
import { Navigate } from "react-router-dom";
import { useRecoilValue } from "recoil";

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useRecoilValue(isAuthenticatedState);
  
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <>{children}</>;
};

export default PublicRoute