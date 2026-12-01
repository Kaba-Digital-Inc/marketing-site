import { useEffect, useState } from "react";
import Figure from "@/components/Figure";
export default function StudioArtwork() {
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <div className="hero-art">
      <Figure
        name="exploded"
        label="Isometric layers assembling into a product"
        plate="#111315"
        intensity={0.65}
        idle={playing}
      />
    </div>
  );
}
