import React from "react";
function HorizondalDashed() {
  return (
    <div
      className="absolute left-0 right-0 w-full h-px"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to right, #B9B9B9 0px 5px, transparent 5px 10px)",
      }}
    />
  );
}
export default HorizondalDashed;
