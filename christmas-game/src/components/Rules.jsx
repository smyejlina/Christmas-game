function Rules({ onStart }) {
  return (
    <main className="rules-screen">
      <h1>How to play</h1>

      <p>Discover your friend’s interests and choose her Christmas gift!</p>

      <ul>
        <li>
          You start with <strong>3 lives</strong>.
        </li>

        <li>
          There are <strong>8 riddles</strong> available.
        </li>

        <li>
          Solve <strong>5 different riddles</strong> to collect 5 clues and
          unlock the gifts.
        </li>

        <li>
          Each incorrect answer costs one life. You can retry while you have
          lives left.
        </li>

        <li>
          Use your clues to choose the correct gift. A wrong gift or losing all
          your lives ends the game.
        </li>
      </ul>

      <div className="rules-actions">
        <button type="button" className="intro-button" onClick={onStart}>
          Start game
        </button>
      </div>
    </main>
  );
}

export default Rules;
