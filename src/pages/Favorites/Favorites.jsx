import { useFavorites } from "../../contexts/FavoritesContext";
import RecipeCard from "../../components/RecipeCard/RecipeCard";
import "./Favorites.css";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="container mt-4">
      <h2>My Favorite Recipes</h2>
      {favorites.length === 0 ? (
        <div className="alert alert-info mt-3">
          You have no favorite recipes yet.
        </div>
      ) : (
        <div className="row">
          {favorites.map((recipe) => (
            <div key={recipe.id} className="col-sm-6 col-md-4 col-lg-3">
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
