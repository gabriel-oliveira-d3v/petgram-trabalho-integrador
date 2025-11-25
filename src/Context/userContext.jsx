/* eslint-disable react-refresh/only-export-components */

import React from "react";
import { TOKEN_POST, TOKEN_VALIDATE_POST } from "../api";
import { useNavigate } from "react-router-dom";

export const UserContext = React.createContext(null);

export const UserStorage = ({ children }) => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const navigate = useNavigate();

  const userLogout = React.useCallback(async () => {
    setData(null);
    setLoading(false);
    setError(false);
    window.localStorage.removeItem("token");
    navigate("/login");
  }, [navigate]);

  React.useEffect(() => {
    async function autoLogin() {
      const token = window.localStorage.getItem("token");
      if (token) {
        try {
          setLoading(true);
          setError(null);
          const { url, options } = TOKEN_VALIDATE_POST(token);
          const response = await fetch(url, options);
          if (!response.ok) throw new Error("Token Inválido");

          const json = await response.json();
          setData(json);
          console.log(json);
        } catch (err) {
          console.log(err);
          userLogout();
        } finally {
          setLoading(false);
        }
      }
    }
    autoLogin();
  }, [userLogout]);

  async function userLogin({ username, password }) {
    try {
      setLoading(true);
      setError(null);

      const { url, options } = TOKEN_POST({ username, password });
      const tokenRes = await fetch(url, options);

      if (!tokenRes.ok) {
        const json = await tokenRes.json();
        throw new Error(json.message || "Erro no login.");
      }
      const { token, user } = await tokenRes.json();
      window.localStorage.setItem("token", token);
      setData(user);
      navigate("/");
    } catch (err) {
      setError(err.message);
      console.log(err);
    } finally {
      setLoading(false);
      console.log(data);
    }
  }

  return (
    <UserContext.Provider value={{ data, loading, error, userLogin }}>
      {children}
    </UserContext.Provider>
  );
};
