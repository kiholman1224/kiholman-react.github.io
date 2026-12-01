import { ClipLoader } from "react-spinners";

// Live region for loading, success and error feedback.
// type: "loading" | "success" | "error" | "" (nothing shown)
// Errors use role="alert" so screen readers announce them right away.
export default function StatusMessage({ type, message, children }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`status status-${type}`} role={type === "error" ? "alert" : "status"}>
      {type === "loading" && (
        <ClipLoader size={18} color="#f2b84b" aria-hidden="true" speedMultiplier={0.8} />
      )}
      <p>{message}</p>
      {children}
    </div>
  );
}
