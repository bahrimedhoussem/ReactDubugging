// src/App.js
import React from 'react';
import Player from './Player';

function App() {
  return (
    <div>
      <h1>Game Players</h1>
      <Player name="Alice" score={10} />
      <Player name="Bob" score={20} />
    </div>
  );
}

export default App;