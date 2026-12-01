import { useEffect, useRef } from "react";

// Page heading + intro text. On each new page the heading receives focus, so
// keyboard and screen reader users land at the top of the new content instead
// of being left on the link they clicked. React 19 lifts <title> into <head>.
export default function PageIntro({ title, lead, children }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [title]);

  return (
    <section className="intro">
      <title>{`${title} | Solar System Explorer`}</title>
      <h1 ref={headingRef} tabIndex={-1}>
        {title}
      </h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </section>
  );
}
