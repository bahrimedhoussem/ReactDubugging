// src/Player.js
import React, { useState } from 'react';

function Player({ name, score }) {
  const [level, setLevel] = useState(1);

  return (
    <div>
      <h2>{name}</h2>
      <p>Score: {score}</p>
      <p>Level: {level}</p>
      <button onClick={() => setLevel(level + 1)}>Level Up</button>
    </div>
  );
}

export default Player;