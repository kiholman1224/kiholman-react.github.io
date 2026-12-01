import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";

export default function NotFoundPage({ message = "That page doesn't exist." }) {
  return (
    <PageIntro title="Lost in Space" lead={message}>
      <p>
        <Link to="/">Go back Home</Link> or <Link to="/explore">start exploring</Link>.
      </p>
    </PageIntro>
  );
}
