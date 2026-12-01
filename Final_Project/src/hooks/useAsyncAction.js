import { useCallback, useState } from "react";
import { getErrorMessage } from "../firebase/errorMessages.js";

const IDLE = { type: "", message: "" };

// Wraps a Firebase request with the feedback the user needs:
//   before: show a spinner + loading message and disable the button
//   after:  show a success message, or Firebase's error message
// Returns true if the request succeeded.
export default function useAsyncAction() {
  const [status, setStatus] = useState(IDLE);
  const [isWorking, setIsWorking] = useState(false);

  const run = useCallback(async (request, { loading, success = "" }) => {
    setIsWorking(true);
    setStatus({ type: "loading", message: loading });
    try {
      await request();
      setStatus(success ? { type: "success", message: success } : IDLE);
      return true;
    } catch (error) {
      setStatus({ type: "error", message: getErrorMessage(error) });
      return false;
    } finally {
      setIsWorking(false);
    }
  }, []);

  const clearStatus = useCallback(() => setStatus(IDLE), []);

  return { status, isWorking, run, clearStatus };
}
