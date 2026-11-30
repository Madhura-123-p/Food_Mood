const isAvailable = true;

function RecipeStatus() {
  return (
    <div>
      {isAvailable ? (
        <h2>Recipe Available</h2>
      ) : (
        <h2>Recipe Not Available</h2>
      )}

      {isAvailable && <button>View Recipe</button>}
    </div>
  );
}

export default RecipeStatus;
