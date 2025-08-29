import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useFavorites } from "../../contexts/FavoritesContext";
import recipesData from "../../data/recipes.json"; // direct import
import "./RecipeDetail.css";

function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();

  useEffect(() => {
    const found = recipesData.find((r) => r.id.toString() === id);
    setRecipe(found);
  }, [id]);

  if (!recipe) return <p className="text-center mt-5">Loading...</p>;

  const isFavorite = favorites.some((fav) => fav.id === recipe.id);

  return (
    <div className="container recipe-detail mt-4">
      <h2 className="mb-3 recipe-name">{recipe.name}</h2>
      <img
        src={recipe.image}
        alt={recipe.name}
        className="img-fluid recipe-pic mb-4"
      />

      <p className="text-muted recipe-desc">{recipe.description}</p>

      <h4 className="section-title">Ingredients</h4>
      <ul className="list-group mb-3 custom-list">
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx} className="list-group-item custom-item">
            {ing}
          </li>
        ))}
      </ul>

      <h4 className="section-title">Instructions</h4>
      <ol className="list-group list-group-numbered mb-3 custom-list">
        {recipe.instructions.map((step, idx) => (
          <li key={idx} className="list-group-item custom-item">
            {step}
          </li>
        ))}
      </ol>

      {isFavorite ? (
        <button
          className="btn btn-danger"
          onClick={() => removeFromFavorites(recipe.id)}
        >
          Remove from Favorites
        </button>
      ) : (
        <button
          className="btn btn-success"
          onClick={() => addToFavorites(recipe)}
        >
          Add to Favorites
        </button>
      )}
    </div>
  );
}

export default RecipeDetail;
