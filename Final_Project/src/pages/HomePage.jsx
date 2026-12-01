import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
import PageIntro from "../components/PageIntro.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import LoginForm from "../components/auth/LoginForm.jsx";
import SignupForm from "../components/auth/SignupForm.jsx";
import LogoutButton from "../components/auth/LogoutButton.jsx";

// Landing page. Signed-out visitors see the log in / sign up forms;
// signed-in users see a welcome panel with links into the site.
export default function HomePage() {
  const { user, authReady } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");

  const redirectTo = location.state?.from;
  const routeNotice = location.state?.notice;

  // After logging in from a redirect, send the user to the page they wanted.
  useEffect(() => {
    if (user && redirectTo) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, redirectTo, navigate]);

  return (
    <div className="home">
      <PageIntro
        title="Explore the Solar System"
        lead="Discover the planets, dwarf planets, and moons that share our corner of space."
      >
        <figure className="hero-figure">
          <img
            src="img/solarsystem.jpg"
            alt="The Sun and the eight planets lined up in order of distance from the Sun."
            width="1200"
            height="600"
          />
          <figcaption>Our solar system, from the Sun out to Neptune.</figcaption>
        </figure>
      </PageIntro>

      <section className="account" aria-labelledby="account-heading">
        <h2 id="account-heading">{user ? "Your Account" : "Get Started"}</h2>

        {!authReady && <StatusMessage type="loading" message="Checking account status…" />}

        {authReady && (notice || routeNotice) && (
          <StatusMessage type={user ? "success" : "info"} message={notice || routeNotice} />
        )}

        {authReady && !user && (
          <>
            <p>
              Log in or create a free account to unlock the Exploration, Data, and Contact
              pages.
            </p>
            <div className="auth-grid">
              <LoginForm onSuccess={setNotice} />
              <SignupForm onSuccess={setNotice} />
            </div>
          </>
        )}

        {authReady && user && (
          <div className="panel welcome-panel">
            <p>
              You're logged in as <strong>{user.email}</strong>.
            </p>
            <h3>Where to next?</h3>
            <ul className="next-steps">
              <li>
                <Link to="/explore">Explore the solar system</Link>: pick a group, then a world.
              </li>
              <li>
                <Link to="/data">Compare the data</Link>: size, distance, gravity, and temperature.
              </li>
              <li>
                <Link to="/contact">Send feedback</Link> through the Contact page.
              </li>
              <li>
                <Link to="/account">Change your password</Link> on the Account page.
              </li>
            </ul>
            <LogoutButton />
          </div>
        )}
      </section>
    </div>
  );
}
