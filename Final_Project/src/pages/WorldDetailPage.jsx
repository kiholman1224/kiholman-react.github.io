import { Link, useOutletContext, useParams } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import WorldFigure from "../components/WorldFigure.jsx";
import InfoSection from "../components/InfoSection.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

// Result of the two-step process: full details for one world.
export default function WorldDetailPage() {
  const { categories } = useOutletContext();
  const { categoryId, worldId } = useParams();
  const category = categories.find((item) => item.id === categoryId);
  const worldIndex = category ? category.worlds.findIndex((item) => item.id === worldId) : -1;

  if (worldIndex === -1) {
    return <NotFoundPage message="We couldn't find that world." />;
  }

  const world = category.worlds[worldIndex];
  const previous = category.worlds[worldIndex - 1];
  const next = category.worlds[worldIndex + 1];

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Exploration", to: "/explore" },
          { label: category.name, to: `/explore/${category.id}` },
          { label: world.name, to: `/explore/${category.id}/${world.id}` },
        ]}
      />

      <div className="planet-intro">
        <PageIntro title={world.name} lead={world.lead}>
          <p>{world.description}</p>
        </PageIntro>
        <WorldFigure image={world.image} />
      </div>

      <div className="detail-columns">
        {world.sections.map((section) => (
          <InfoSection key={section.heading} heading={section.heading} paragraphs={section.paragraphs} />
        ))}
      </div>

      <nav className="page-links" aria-label={`More ${category.name}`}>
        {previous ? (
          <Link to={`/explore/${category.id}/${previous.id}`}>← {previous.name}</Link>
        ) : (
          <span />
        )}
        <Link to={`/explore/${category.id}`}>All {category.name}</Link>
        {next ? <Link to={`/explore/${category.id}/${next.id}`}>{next.name} →</Link> : <span />}
      </nav>
    </>
  );
}
