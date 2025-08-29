import React, { useState, useEffect } from "react";
import RecipeCard from "../../components/RecipeCard/RecipeCard";
import SearchBar from "../../components/Search/SearchBar";
import recipesData from "../../data/recipes.json";
import "./Home.css";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setRecipes(recipesData);
  }, []);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-container my-4">
      <div className="welcome-banner">
        <h1 className="text-center mb-4">Discover Filipino Cuisine</h1>
        <h3>
          {" "}
          Discover and explore your favorite Filipino dishes — from timeless
          classics to modern twists.{" "}
        </h3>

        <div className="mb-4">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      </div>

      <div className="row">
        {filteredRecipes.slice(0, 20).map((recipe) => (
          <div key={recipe.id} className="col-md-3 mb-4">
            <RecipeCard recipe={recipe} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
