import { createContext, useContext } from "react";

export const AuthContext = createContext({ user: null, authReady: false });

// Any component can call useAuth() to learn who is signed in.
export function useAuth() {
  return useContext(AuthContext);
}
