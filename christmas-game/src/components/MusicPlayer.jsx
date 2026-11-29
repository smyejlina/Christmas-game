import { useRef, useState } from "react";
import musicTrack from "../assets/music.mp3";

function MusicPlayer() {
  const audio = useRef(null);
  //   the music is tsill not on :(
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function toggleMusic() {
    const audioPlayer = audio.current;
    if (!audioPlayer || loading) return;

    if (!audioPlayer.paused) {
      player.pause();
      return;
    }
    setError("");
    setLoading(true);
    // low sound
    player.volume = 0.05;
    try {
      await player.play();
    } catch {
      setError("Music could not be played.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="music-controls">
      <audio
        ref={audio}
        src={musicTrack}
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setError("Music is unavailable.");
        }}
      />
      {/* hopefully its never used */}
      {error && (
        <p className="music-error" role="status">
          {error}
        </p>
      )}
      <button
        type="button"
        className="intro-button"
        onClick={toggleMusic}
        disabled={loading}
        aria-label={
          playing ? "Pause background music" : "Play background music"
        }
      >
        {loading ? "Loading..." : playing ? "Pause music" : "Play music"}
      </button>
    </div>
  );
}

export default MusicPlayer;
