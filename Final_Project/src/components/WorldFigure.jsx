import { imagePath } from "../utils/imagePath.js";

export default function WorldFigure({ image }) {
  if (!image) {
    return null;
  }

  return (
    <figure className="world-figure">
      <img src={imagePath(image.src)} alt={image.alt} />
      <figcaption>
        {image.caption} Image: <cite>{image.credit}</cite>
      </figcaption>
    </figure>
  );
}
