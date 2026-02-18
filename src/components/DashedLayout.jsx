import React from "react";

function DashedLayout({ children }) {
  return (
    <div className=" border-t border-transparent
              [border-image:repeating-linear-gradient(to_right,gray_0_5px,transparent_2px_10px)_1] md:px-25 px-7.75">
      {children}
    </div>
  );
}

export default DashedLayout;
