import { Outlet } from "react-router-dom";
import useSolarSystem from "../hooks/useSolarSystem.js";
import StatusMessage from "../components/StatusMessage.jsx";

// Parent route for the two-step process. It loads the data from Firebase once,
// then hands it to whichever step is showing through the Outlet context.
export default function ExploreLayout() {
  const { categories, status, retry } = useSolarSystem();

  if (status === "loading") {
    return <StatusMessage type="loading" message="Loading solar system data…" />;
  }

  if (status === "error") {
    return (
      <StatusMessage
        type="error"
        message="Sorry, the solar system data could not be loaded. Check your connection and try again."
      >
        <button type="button" onClick={retry}>
          Try Again
        </button>
      </StatusMessage>
    );
  }

  return <Outlet context={{ categories }} />;
}
