import { useEffect } from "react";
import { userState, isAuthenticatedState, tokenState } from "@/store/auth";
import { useSetRecoilState } from "recoil";
import { User } from "@/types"


export default function AuthWrapper(
  { children }:{children:React.ReactNode})
{
  const setUser = useSetRecoilState(userState);
  const setIsAuthenticated = useSetRecoilState(isAuthenticatedState);
  const setToken = useSetRecoilState(tokenState);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        const userData: User = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
        setToken(storedToken);
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, [setUser, setIsAuthenticated, setToken]);

  return <>{children}</>;
};
