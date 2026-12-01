import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/config.js";
import useAsyncAction from "../../hooks/useAsyncAction.js";
import StatusMessage from "../StatusMessage.jsx";

// Signs out, then returns to Home with a confirmation message.
export default function LogoutButton({ className = "" }) {
  const navigate = useNavigate();
  const { status, isWorking, run } = useAsyncAction();

  async function handleClick() {
    const succeeded = await run(() => signOut(auth), { loading: "Logging out…" });
    if (succeeded) {
      navigate("/", { replace: true, state: { notice: "You're logged out. Log in again to keep exploring." } });
    }
  }

  return (
    <div className={className}>
      <button type="button" className="button-secondary" onClick={handleClick} disabled={isWorking}>
        {isWorking ? "Logging out…" : "Log Out"}
      </button>
      {status.type === "error" && <StatusMessage {...status} />}
    </div>
  );
}
