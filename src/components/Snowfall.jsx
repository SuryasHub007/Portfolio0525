import React from "react";
import "./Snowfall.css";

const flakes = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${-((index * 7) % 18)}s`,
  duration: `${12 + ((index * 13) % 12)}s`,
  size: `${3 + (index % 4)}px`,
  drift: `${((index * 19) % 70) - 35}px`,
  opacity: 0.28 + (index % 5) * 0.1,
}));

const Snowfall = () => (
  <div className="winter-snow" aria-hidden="true">
    {flakes.map((flake, index) => (
      <span
        key={index}
        style={{
          "--flake-left": flake.left,
          "--flake-delay": flake.delay,
          "--flake-duration": flake.duration,
          "--flake-size": flake.size,
          "--flake-drift": flake.drift,
          "--flake-opacity": flake.opacity,
        }}
      />
    ))}
  </div>
);

export default Snowfall;
