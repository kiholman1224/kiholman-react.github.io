import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config.js";
import { AuthContext } from "./AuthContext.js";

// Listens to Firebase once for the whole app and shares the signed-in user.
// authReady stays false until Firebase has told us whether someone is signed in,
// so protected pages can show "Checking sign-in…" instead of bouncing the user.
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const stopListening = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return stopListening;
  }, []);

  return <AuthContext.Provider value={{ user, authReady }}>{children}</AuthContext.Provider>;
}
