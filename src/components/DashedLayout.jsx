import React from "react";

function DashedLayout({ children }) {
  return (
    <div className="border-t-2 border-dashed  border-black/30 px-25">
      {children}
    </div>
  );
}

export default DashedLayout;
