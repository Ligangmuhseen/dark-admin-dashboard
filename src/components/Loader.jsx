import React, { useEffect } from "react";
import $ from "jquery";

const Loader = () => {
  useEffect(() => {
    // Fade out the loader after 3 seconds
    $("#loading-wrapper").fadeOut(3000);
  }, []);

  return (
    <>
      <div id="loading-wrapper">
        <div className="spinner-border"></div>
        <div className="loading-message">
          <span>L</span>
          <span>o</span>
          <span>a</span>
          <span>d</span>
          <span>i</span>
          <span>n</span>
          <span>g</span>
        </div>
      </div>
    </>
  );
};

export default Loader;
