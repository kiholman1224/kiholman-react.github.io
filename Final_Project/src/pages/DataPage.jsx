import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import StatsTable from "../components/StatsTable.jsx";
import { STAT_GROUPS } from "../data/worldStats.js";

export default function DataPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Data", to: "/data" },
        ]}
      />
      <PageIntro
        title="Data"
        lead="Size, distance, gravity, and average temperature for every world on the Exploration page."
      >
        <p>
          An astronomical unit (AU) is the average distance from Earth to the Sun, about 150
          million kilometers. A dash (—) means the value doesn't apply or isn't well measured.
          On a small screen, swipe a table sideways to see every column.
        </p>
      </PageIntro>

      {STAT_GROUPS.map((group) => (
        <StatsTable key={group.id} title={group.title} worlds={group.worlds} />
      ))}

      <p>
        Want the full story on one of these? <Link to="/explore">Head to Exploration</Link>.
      </p>
    </>
  );
}
