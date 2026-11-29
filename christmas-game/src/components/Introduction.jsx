import { useEffect, useState } from "react";
import elfLow from "../assets/elf-low.png";
import elfMiddle from "../assets/elf-middle.png";
import elfUp from "../assets/elf-up.png";
import background1 from "../assets/background-1.png";
import background2 from "../assets/background-2.png";
import background3 from "../assets/background-3.png";

const elfanimations = [elfLow, elfMiddle, elfUp, elfMiddle];
const bgAnimations = [background1, background2, background3];
const title = "It's tiiiime!";
const message =
  "Let's choose a Christmas gift for your friend. First, let's discover what they like!";
function Introduction({ onContinue }) {
  const [frame, setFrame] = useState(0); //animate elf and bg
  const [letters, setLetters] = useState(0); //animate text

  useEffect(() => {
    //loading all images with theur source
    [...elfanimations, ...bgAnimations].forEach((source) => {
      const image = new Image();
      image.src = source;
    });
  }, []);

  // after 300 miliseconds change the frame so it seems naimated
  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((previous) => previous + 1);
    }, 300);

    return () => clearInterval(timer);
  }, []);
  // after 45 miliseconds chage letter to give the effect of typing
  useEffect(() => {
    let n = 0;
    const totalLetters = title.length + message.length;

    const timer = setInterval(() => {
      n += 1;
      setLetters(n);

      if (n >= totalLetters) {
        clearInterval(timer);
      }
    }, 45);

    return () => clearInterval(timer);
  }, []);

  const titleShow = title.slice(0, letters);
  const messageShow = message.slice(0, Math.max(0, letters - title.length));

  return (
    <main className="introduction">
      <img
        className="intro-elf"
        src={elfanimations[frame % elfanimations.length]}
        alt="A Christmas elf raising its arms"
        width="64"
        height="64"
      />

      <div className="intro-dialogue">
        <h1>{titleShow}</h1>

        <p className="intro-message">
          {messageShow}
          {/* if typing ended then add blinking cursor */}
          {letters >= title.length && (
            <span className="blinking-cursor" aria-hidden="true">
              |
            </span>
          )}
        </p>

        <button type="button" className="intro-button" onClick={onContinue}>
          OK
        </button>
      </div>

      <div className="intro-scenery" aria-hidden="true">
        <img src={bgAnimations[frame % bgAnimations.length]} alt="" />
      </div>
    </main>
  );
}

export default Introduction;
