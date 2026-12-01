// One titled block of facts on a world's detail page.
export default function InfoSection({ heading, paragraphs }) {
  return (
    <section className="info-section">
      <h2>{heading}</h2>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  );
}
