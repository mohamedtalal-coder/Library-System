import React from "react";

const LoadingScreen = ({ label = "Loading your library" }) => {
  return (
    <div className="loading-screen">
      <div className="loading-card">
        <div className="loading-orbit">
          <div className="loading-core" />
        </div>
        <div className="loading-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="loading-text">{label}</div>
      </div>
      <div className="loading-glow" />
    </div>
  );
};

export default LoadingScreen;
