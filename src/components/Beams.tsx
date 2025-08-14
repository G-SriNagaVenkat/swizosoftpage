import { FC, useEffect, useRef } from "react";
import "./Beams.css";

interface BeamsProps {
  beamWidth?: number;
  beamHeight?: number;
  beamNumber?: number;
  lightColor?: string;
  speed?: number;
  noiseIntensity?: number;
  scale?: number;
  rotation?: number;
}

const Beams: FC<BeamsProps> = ({
  beamWidth = 2,
  beamHeight = 15,
  beamNumber = 12,
  lightColor = "#ffffff",
  speed = 2,
  noiseIntensity = 1.75,
  scale = 0.2,
  rotation = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create animated beam elements
    for (let i = 0; i < beamNumber; i++) {
      const beam = document.createElement('div');
      beam.className = 'beam';
      beam.style.left = `${(i / beamNumber) * 100}%`;
      beam.style.width = `${beamWidth}px`;
      beam.style.height = '100%';
      beam.style.background = `linear-gradient(to bottom, transparent, ${lightColor}, transparent)`;
      beam.style.animationDelay = `${i * 0.5}s`;
      beam.style.transform = `rotate(${rotation}deg)`;
      containerRef.current.appendChild(beam);
    }

    // Cleanup
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [beamNumber, beamWidth, lightColor, rotation]);

  return (
    <div 
      ref={containerRef}
      className="beams-container"
      style={{
        '--beam-speed': `${speed}s`,
        '--beam-color': lightColor,
      } as React.CSSProperties}
    />
  );
};

export default Beams;
