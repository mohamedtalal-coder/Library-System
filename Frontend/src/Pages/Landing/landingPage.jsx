import React from "react";
import Hero from "../../Features/Landing/components/Hero";
import FeaturedGrid from "../../Features/Landing/components/FeaturedGrid";
import CTA from "../../Features/Landing/components/CTA";

function LandingPage() {
  return (
    <>
      <Hero />
      <div id="features-section">
        <FeaturedGrid />
      </div>
      <CTA />
    </>
  );
}

export default LandingPage;
