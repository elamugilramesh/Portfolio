import React from "react";

export default function StarsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        background: "radial-gradient(circle at 60% 30%, #c7d2fe 2%, transparent 80%), radial-gradient(circle at 70% 80%, #ddd6fe 1.5%, transparent 70%)"
      }}
    />
  );
}
