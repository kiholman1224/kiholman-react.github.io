import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
import LogoutButton from "./auth/LogoutButton.jsx";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/explore", label: "Exploration" },
  { to: "/data", label: "Data" },
  { to: "/contact", label: "Contact" },
  { to: "/account", label: "Account", signedInOnly: true },
];

// Site title, main navigation, and the logout button when signed in.
// NavLink sets aria-current="page" on the active link automatically.
export default function Header() {
  const { user } = useAuth();
  const links = NAV_LINKS.filter((link) => user || !link.signedInOnly);

  return (
    <header className="site-header">
      <p className="site-title">
        <Link to="/">Solar System Explorer</Link>
      </p>
      <nav aria-label="Main">
        <ul>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {user && <LogoutButton className="header-logout" />}
    </header>
  );
}
