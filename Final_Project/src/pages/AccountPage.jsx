import { useAuth } from "../context/AuthContext.js";
import PageIntro from "../components/PageIntro.jsx";
import ChangePasswordForm from "../components/auth/ChangePasswordForm.jsx";
import LogoutButton from "../components/auth/LogoutButton.jsx";

export default function AccountPage() {
  const { user } = useAuth();

  return (
    <>
      <PageIntro title="Account" lead={`You're logged in as ${user.email}.`}>
        <p>Change your password below, or log out when you're done.</p>
      </PageIntro>
      <div className="account-grid">
        <ChangePasswordForm />
        <div className="panel">
          <h2>Log Out</h2>
          <p>Logging out locks every page except Home until you log in again.</p>
          <LogoutButton />
        </div>
      </div>
    </>
  );
}
