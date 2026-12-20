import { useState, createContext } from "react";
import { login, signup } from "../api/aeroview-api";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useCallback } from "react";

export const AuthContext = createContext(null); //eslint-disable-line

const AuthContextProvider = (props) => {
  const existingToken = localStorage.getItem("token");
  const existingUserName = localStorage.getItem("userName") || ""; // locally stored to allow users to stay logged in after refreshing
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(existingToken)); // User may already be logged-in on refresh
  const [authToken, setAuthToken] = useState(existingToken); //eslint-disable-line
  const [userName, setUserName] = useState(existingUserName);
  const queryClient = useQueryClient();

  // const ONE_HOUR_IN_MS = 5 * 1000; // TESTING ONLY
  const ONE_HOUR_IN_MS = 60 * 60 * 1000;

  //Function to put JWT token in local storage.
  const setToken = (data) => {
    localStorage.setItem("token", data);
    localStorage.setItem("tokenExpiry", Date.now() + ONE_HOUR_IN_MS); // Save a one-hour expiry for auto logout
    setAuthToken(data);
  }

  const authenticate = async (username, password) => {
    const result = await login(username, password);
    if (result.token) {
      setToken(result.token)
      setIsAuthenticated(true);
      setUserName(username);
      localStorage.setItem("userName", username);
    }
    return result;
  };

  const register = async (username, password) => {
    const result = await signup(username, password);
    if (result.token) {
      setToken(result.token)
      setIsAuthenticated(true);
      setUserName(username);
      localStorage.setItem("userName", username);
    }
    return result;
  };

  const signout = useCallback(() => { // remove token from local storage on log out
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("tokenExpiry"); // remove expiry on logout
    setAuthToken(null);
    setUserName("");
    queryClient.clear(); // Clear the query cache when signing out 
    setTimeout(() => setIsAuthenticated(false), 100);
  }, [queryClient]);

  // Auto logout when the token expires
  useEffect(() => {
    if (!authToken) {
      return;
    }

    const remainingMs = Number(localStorage.getItem("tokenExpiry")) - Date.now();
    const timer = setTimeout(signout, Math.max(0, remainingMs));
    return () => clearTimeout(timer); // React needs to call this later on, not on refresh (why it's a function)
  }, [authToken, signout]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        authenticate,
        register,
        signout,
        userName
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;