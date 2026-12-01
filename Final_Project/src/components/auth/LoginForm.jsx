import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config.js";
import useAsyncAction from "../../hooks/useAsyncAction.js";
import FormField from "../FormField.jsx";
import StatusMessage from "../StatusMessage.jsx";

export default function LoginForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { status, isWorking, run } = useAsyncAction();

  async function handleSubmit(event) {
    event.preventDefault();
    const succeeded = await run(() => signInWithEmailAndPassword(auth, email.trim(), password), {
      loading: "Logging in…",
    });
    if (succeeded) {
      onSuccess("Welcome back! The whole site is now unlocked.");
    }
  }

  return (
    <form className="panel auth-form" onSubmit={handleSubmit}>
      <h2>Log In</h2>
      <p className="field-hint">Already have an account? Log in here.</p>
      <FormField
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <FormField
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <StatusMessage {...status} />
      <button type="submit" disabled={isWorking}>
        {isWorking ? "Logging in…" : "Log In"}
      </button>
    </form>
  );
}
