import { useState } from "react";

function MoodSelector() {
  const [mood, setMood] = useState("Happy");

  return (
    <div>
      <h2>Selected Mood: {mood}</h2>

      <button onClick={() => setMood("Comfort")}>
        Comfort
      </button>

      <button onClick={() => setMood("Energetic")}>
        Energetic
      </button>
    </div>
  );
}

export default MoodSelector;
