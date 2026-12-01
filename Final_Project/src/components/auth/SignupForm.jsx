import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config.js";
import useAsyncAction from "../../hooks/useAsyncAction.js";
import FormField from "../FormField.jsx";
import StatusMessage from "../StatusMessage.jsx";

const MIN_PASSWORD_LENGTH = 6;

export default function SignupForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");
  const { status, isWorking, run } = useAsyncAction();

  async function handleSubmit(event) {
    event.preventDefault();
    // Catch a mistyped password before it ever reaches Firebase.
    if (password !== confirmPassword) {
      setFormError("The two passwords don't match.");
      return;
    }
    setFormError("");
    const succeeded = await run(
      () => createUserWithEmailAndPassword(auth, email.trim(), password),
      { loading: "Creating your account…" }
    );
    if (succeeded) {
      onSuccess("Account created! The whole site is now unlocked.");
    }
  }

  return (
    <form className="panel auth-form" onSubmit={handleSubmit}>
      <h2>Create an Account</h2>
      <p className="field-hint">New here? It's free and takes a few seconds.</p>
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
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        type="password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <FormField
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        required
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
      />
      {formError ? <StatusMessage type="error" message={formError} /> : <StatusMessage {...status} />}
      <button type="submit" disabled={isWorking}>
        {isWorking ? "Creating account…" : "Create Account"}
      </button>
    </form>
  );
}
