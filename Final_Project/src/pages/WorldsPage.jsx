import { Link, useOutletContext, useParams } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import ChoiceCard from "../components/ChoiceCard.jsx";
import StepIndicator from "../components/StepIndicator.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

// Step 2 of 2: choose a world inside the selected category.
export default function WorldsPage() {
  const { categories } = useOutletContext();
  const { categoryId } = useParams();
  const category = categories.find((item) => item.id === categoryId);

  if (!category) {
    return <NotFoundPage message="That category doesn't exist." />;
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Exploration", to: "/explore" },
          { label: category.name, to: `/explore/${category.id}` },
        ]}
      />
      <PageIntro title={category.name} lead={category.lead}>
        <p>{category.description}</p>
        <StepIndicator
          step={2}
          instructions={`Choose a ${(category.itemLabel || "world").toLowerCase()} to read more about it.`}
        />
      </PageIntro>

      <section aria-labelledby="worlds-heading">
        <h2 id="worlds-heading">{category.name}</h2>
        <ul className="card-grid">
          {category.worlds.map((world) => (
            <ChoiceCard
              key={world.id}
              to={world.id}
              title={world.name}
              summary={world.summary}
              image={world.image}
              actionLabel="Read more"
            />
          ))}
        </ul>
      </section>

      <p>
        <Link className="button-link" to="/explore">
          ← Back to all categories
        </Link>
      </p>
    </>
  );
}
