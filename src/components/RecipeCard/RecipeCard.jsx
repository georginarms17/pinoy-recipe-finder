import { Link } from "react-router-dom";
import "./RecipeCard.css";

function RecipeCard({ recipe }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={recipe.image}
        className="card-img-top"
        alt={recipe.name}
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{recipe.name}</h5>
        <p className="card-text text-muted" style={{ flexGrow: 1 }}>
          {recipe.description}
        </p>
        <Link to={`/recipe/${recipe.id}`} className="btn btn-primary mt-auto">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
