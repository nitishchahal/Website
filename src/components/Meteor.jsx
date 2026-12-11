import React from "react";

const Meteor = ({ id, startX, startY, moveX, moveY, duration, size }) => {
  return (
    <div
      className="meteor"
      style={{
        left: startX,
        top: startY,
        "--moveX": moveX,
        "--moveY": moveY,
        animationDuration: `${duration}s`,
        width: size,
        height: size,
      }}
    />
  );
};

export default Meteor;