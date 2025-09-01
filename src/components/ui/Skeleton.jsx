import React from "react";

const Skeleton = ({ className = "", style = {} }) => (
  <div
    className={`bg-surface animate-pulse rounded ${className}`}
    style={style}
  />
);

export default Skeleton;
