function RecipeCard({ title, description, mood }) {
  return (
    <div className="recipe-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="mood-tag">Mood: {mood}</span>
    </div>
  );
}

export default RecipeCard;
