import { useOutletContext } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import ChoiceCard from "../components/ChoiceCard.jsx";
import StepIndicator from "../components/StepIndicator.jsx";

// Step 1 of 2: choose a category.
export default function CategoriesPage() {
  const { categories } = useOutletContext();

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Exploration", to: "/explore" },
        ]}
      />
      <PageIntro
        title="Exploration"
        lead="Our solar system has eight planets, five recognized dwarf planets, and hundreds of moons."
      >
        <StepIndicator step={1} instructions="Choose a group to see the worlds in it." />
      </PageIntro>

      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading">Categories</h2>
        <ul className="card-grid">
          {categories.map((category) => (
            <ChoiceCard
              key={category.id}
              to={category.id}
              title={category.name}
              summary={category.summary}
              image={category.worlds[0]?.image}
              actionLabel={`See ${category.worlds.length} worlds`}
            />
          ))}
        </ul>
      </section>
    </>
  );
}
