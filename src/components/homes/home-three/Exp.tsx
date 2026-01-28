import { useState, useEffect, useRef } from "react";

const videos = [
  "/assets/videos/enjoy.mp4",
  "/assets/videos/enjoy2.mp4",   // 2nd video
];

const AutoVideoSlider = () => {
  const videoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto slide change every 2 sec
  useEffect(() => {
    const slider = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % videos.length);
    }, 2000);
    return () => clearInterval(slider);
  }, []);

  // reload & play on index change
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [activeIndex]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: "12px",
        transition: "opacity 0.5s ease-in-out",
      }}
    >
      <source src={videos[activeIndex]} type="video/mp4" />
    </video>
  );
};

export default AutoVideoSlider;
