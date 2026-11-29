import { useState } from "react";

import Introduction from "./components/Introduction";
import Rules from "./components/Rules";
import Game from "./components/Game";
import MusicPlayer from "./components/MusicPlayer";

import "./App.css";

function App() {
  // starting screen is introduction
  const [screen, setScreen] = useState("introduction");

  let screenContent;

  if (screen === "rules") {
    // if btn start game is clicked will go to game
    screenContent = <Rules onStart={() => setScreen("game")} />;
  } else if (screen === "game") {
    screenContent = <Game />;
  } else {
    // if btn ok is clecked will set screen to rules
    screenContent = <Introduction onContinue={() => setScreen("rules")} />;
  }

  return (
    <>
      {/* btn to play some  msic */}
      <MusicPlayer />
      {/* displays the needed screen */}
      {screenContent}
    </>
  );
}

export default App;
