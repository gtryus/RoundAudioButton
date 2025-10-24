import { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import "./roundAudioButton.css";

interface RoundAudioButtonProps {
  src: string;
  size?: number;
  color?: string;
  bgColor?: string;
}
const RoundAudioButton = ({ src, size = 40, bgColor = "lightgray", color='white' }: RoundAudioButtonProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const style = { width: size, height: size, backgroundColor: bgColor, color: color };

  const toggle = () => {
    if (!playing) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  };

  return (
    <div className="roundAudioButton-wrapper">
      <button
        onClick={() => {
          toggle();
          setPlaying(!playing);
        }}
        style={style}
        className={`roundAudioButton ${playing ? 'playing' : ''}`}
      >
        {playing ? <FaPause size={size/2} /> : <FaPlay size={size/2} />}
      </button>
      <audio ref={audioRef} src={src} onEnded={() => setPlaying(false)} />
    </div>
  );
};
export default RoundAudioButton;
