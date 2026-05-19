import React, { memo } from "react";

function MemoChild=(props)=> {
  console.log("Momo Child");

  return (
    <div>
      <h1>MemomChild</h1>
    </div>
  );
}

export default memo(MemoChild);
