import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        &copy; 2026 Kaiden Holman · <Link to="/contact">Contact</Link>
      </p>
      <p>Image credits to NASA</p>
    </footer>
  );
}
