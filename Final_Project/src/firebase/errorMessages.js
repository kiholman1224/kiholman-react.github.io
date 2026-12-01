// Friendlier versions of the most common Firebase error codes.
const ERROR_MESSAGES = {
  "auth/invalid-credential": "That email and password combination is incorrect.",
  "auth/wrong-password": "That password is incorrect.",
  "auth/user-not-found": "No account uses that email. Create one below.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/email-already-in-use": "An account with that email already exists. Try logging in instead.",
  "auth/weak-password": "Passwords must be at least 6 characters long.",
  "auth/missing-password": "Please enter a password.",
  "auth/requires-recent-login": "For security, log out and back in, then try again.",
  "auth/too-many-requests": "Too many attempts. Please wait a minute and try again.",
  "auth/network-request-failed": "Network error. Check your connection and try again.",
  PERMISSION_DENIED: "You don't have permission to do that. Try logging out and back in.",
};

// Falls back to Firebase's own message so the user always sees the real cause.
export function getErrorMessage(error) {
  return ERROR_MESSAGES[error.code] || error.message || "Something went wrong. Please try again.";
}
