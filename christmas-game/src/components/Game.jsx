import { useState } from "react";
import { riddles } from "../data/riddles";
import GiftRoom from "./GiftRoom";

function Game() {
  // to go throught riddles
  const [riddleIndex, setRiddleIndex] = useState(0);
  //   userAnswer
  const [answer, setAnswer] = useState("");
  //   userLives
  const [lives, setLives] = useState(3);
  //   list of clues
  const [clues, setClues] = useState([]);
  //   wrong or right
  const [feedback, setFeedback] = useState("");
  // set the first riddle
  const riddle = riddles[riddleIndex];
  const solved = clues.some((clue) => clue.id === riddle.id);
  function checkAnswer(event) {
    event.preventDefault();
    // if the player won or lost all their lives
    if (solved || lives === 0 || clues.length >= 5) return;
    // allows different version of answer so no mistake even if there is a weird uppercase or space
    const cleanedAnswer = answer.trim().toLowerCase().replace(/\s+/g, " ");
    if (!cleanedAnswer) return;
    // verifies if the answer is correct aka in the answer list of the riddle
    const isCorrect = riddle.answers.includes(cleanedAnswer);
    // adds a clue to the list of clue so that theuser can have more informations abt the gift teh user wants
    if (isCorrect) {
      setClues((previous) => [
        ...previous,
        {
          id: riddle.id,
          text: riddle.clue,
        },
      ]);
      setFeedback("Correct! You unlocked a clue.");
    } else {
      // one life lost
      setLives((previous) => Math.max(0, previous - 1));
      setFeedback("Incorrect answer. You lost one life.");
    }
  }
  function nextRiddle() {
    // if the riddle is still not solved u stay in this riddle or if there is nor more riddles
    if (!solved || riddleIndex >= riddles.length - 1) return;
    // otherwise go to the next riddle and reset feedback and answer
    setRiddleIndex((previous) => previous + 1);
    setAnswer("");
    setFeedback("");
  }
  // restrat everything the user probably wnat to paly again
  function restart() {
    setRiddleIndex(0);
    setAnswer("");
    setLives(3);
    setClues([]);
    setFeedback("");
  }
  if (lives === 0) {
    return (
      <main className="game-screen">
        <h1>Game over!</h1>
        <p>You have no lives left.</p>

        <button type="button" className="intro-button" onClick={restart}>
          Try again
        </button>
      </main>
    );
  }
  // All clues were found now we should go to the giftRoom
  if (clues.length >= 5) {
    return <GiftRoom onRestart={restart} />;
  }
  return (
    <main className="game-screen">
      <div className="game-header">
        <span>Lives: {lives} / 3</span>
        <span>Clues: {clues.length} / 5</span>
      </div>
      <h1>
        Riddle {riddleIndex + 1} of {riddles.length}
      </h1>
      <p className="riddle-question">{riddle.question}</p>
      <form className="answer-form" onSubmit={checkAnswer}>
        <label htmlFor="riddle-answer">Your answer</label>
        <input
          id="riddle-answer"
          type="text"
          value={answer}
          //   what the user types
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Type your answer..."
          autoComplete="off"
          disabled={solved}
          required
        />
        <button type="submit" className="intro-button" disabled={solved}>
          {solved ? "Solved!" : "Check answer"}
        </button>
      </form>
      <p className="answer-feedback" role="status">
        {feedback}
      </p>
      {solved && (
        <button type="button" className="intro-button" onClick={nextRiddle}>
          Next riddle
        </button>
      )}
      {/* if there is aclues then show them */}
      {clues.length > 0 && (
        <section className="unlocked-clue">
          <strong>Collected clues</strong>

          <ul className="clue-list">
            {clues.map((clue) => (
              <li key={clue.id}>{clue.text}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default Game;
