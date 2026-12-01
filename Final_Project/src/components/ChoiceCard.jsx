import { Link } from "react-router-dom";
import { imagePath } from "../utils/imagePath.js";

// One clickable card in the two-step picker. The whole card is clickable
// (the link's ::after covers it), but only the link is in the tab order.
export default function ChoiceCard({ to, title, summary, image, actionLabel }) {
  return (
    <li className="card">
      {image && <img src={imagePath(image.src)} alt="" loading="lazy" />}
      <h3>
        <Link to={to}>{title}</Link>
      </h3>
      <p>{summary}</p>
      <p className="card-action" aria-hidden="true">
        {actionLabel} →
      </p>
    </li>
  );
}
