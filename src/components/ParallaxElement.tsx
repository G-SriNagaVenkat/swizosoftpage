import { ReactNode } from "react";
import { useParallax } from "@/hooks/useParallax";

interface ParallaxElementProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

const ParallaxElement: React.FC<ParallaxElementProps> = ({
  children,
  speed = 0.3,
  className = ""
}) => {
  const offset = useParallax(speed);

  return (
    <div
      className={`parallax-element ${className}`}
      style={{
        transform: `translateY(${offset}px) translateZ(0)`,
        willChange: 'transform'
      }}
      data-testid="parallax-element"
    >
      {children}
    </div>
  );
};

export default ParallaxElement;
