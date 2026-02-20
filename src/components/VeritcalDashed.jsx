import React from "react";

function VerticalDashed({ position = "both", height = "500vh" }) {
  const lineStyle = {
    backgroundImage:
      "repeating-linear-gradient(to bottom, #B9B9B9 0px 5px, transparent 5px 10px)",
  };

  return (
    <>
      {(position === "left" || position === "both") && (
        <div
          className="absolute left-4 md:left-20 top-0 w-px"
          style={{ ...lineStyle, height }}
        />
      )}

      {(position === "right" || position === "both") && (
        <div
          className="absolute right-4 md:right-20 top-0 w-px"
          style={{ ...lineStyle, height }}
        />
      )}
    </>
  );
}

export default VerticalDashed;
