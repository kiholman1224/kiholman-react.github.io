import { useState } from "react";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { useAuth } from "../../context/AuthContext.js";
import useAsyncAction from "../../hooks/useAsyncAction.js";
import FormField from "../FormField.jsx";
import StatusMessage from "../StatusMessage.jsx";

const MIN_PASSWORD_LENGTH = 6;

// Firebase only lets a user change their password if they signed in recently,
// so we confirm the current password first (reauthenticate), then update it.
export default function ChangePasswordForm() {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");
  const { status, isWorking, run } = useAsyncAction();

  async function handleSubmit(event) {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      setFormError("The new passwords don't match.");
      return;
    }
    if (newPassword === currentPassword) {
      setFormError("Your new password must be different from your current one.");
      return;
    }
    setFormError("");
    const succeeded = await run(
      async () => {
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        await updatePassword(user, newPassword);
      },
      { loading: "Updating your password…", success: "Your password was changed." }
    );
    if (succeeded) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  }

  return (
    <form className="panel auth-form" onSubmit={handleSubmit}>
      <h2>Change Password</h2>
      <FormField
        label="Current password"
        type="password"
        autoComplete="current-password"
        required
        value={currentPassword}
        onChange={(event) => setCurrentPassword(event.target.value)}
      />
      <FormField
        label="New password"
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        type="password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        required
        value={newPassword}
        onChange={(event) => setNewPassword(event.target.value)}
      />
      <FormField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        minLength={MIN_PASSWORD_LENGTH}
        required
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
      />
      {formError ? <StatusMessage type="error" message={formError} /> : <StatusMessage {...status} />}
      <button type="submit" disabled={isWorking}>
        {isWorking ? "Updating…" : "Change Password"}
      </button>
    </form>
  );
}
