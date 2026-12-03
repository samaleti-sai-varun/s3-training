import Home from "../sections/Home";
import WhatWeBuild from "../sections/WhatWeBuild";
import HowWeBuild from "../sections/HowWeBuild";
import TrainingProgram from "../sections/TrainingProgram";

import FadeIn from "../components/FadeIn";
import BuildWithUs from "../sections/BuildWithUs";

function LandingPage() {
  return (
    <>
      <Home />

      <FadeIn>
        <WhatWeBuild />
      </FadeIn>

      <FadeIn>
        <HowWeBuild />
      </FadeIn>

      <FadeIn>
        <TrainingProgram />
      </FadeIn>

      <FadeIn>
        <BuildWithUs />
      </FadeIn>
    </>
  );
}
export default LandingPage;