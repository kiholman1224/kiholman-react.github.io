import { useRef } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

// Shared frame around every route: skip link, header, page content, footer.
export default function Layout() {
  const mainRef = useRef(null);

  // With hash routing, a plain href="#main-content" would be read as a route
  // and show the Not Found page, so the skip link moves focus itself.
  function skipToMain(event) {
    event.preventDefault();
    mainRef.current?.focus();
  }

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={skipToMain}>
        Skip to main content
      </a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
