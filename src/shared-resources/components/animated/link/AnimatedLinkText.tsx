import React from "react";
import "./animatedLinkStyles.scss";

interface AnimatedLinkTextProps {
  title: string;
}
const AnimatedLinkText: React.FC<AnimatedLinkTextProps> = ({ title }) => {
  return (
    <div className="animated-link" data-text={title}>
      {title.split("").map((ch, index) => (
        <span key={`${index}-${ch}`}>{ch}</span>
      ))}
    </div>
  );
};

export default AnimatedLinkText;
