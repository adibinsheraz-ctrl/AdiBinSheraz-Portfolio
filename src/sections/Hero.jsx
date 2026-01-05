import { Canvas, useFrame } from "@react-three/fiber";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";
import { Astronaut } from "../components/Astronaut";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import Loader from "../components/Loader";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 });

  const getAstronautProps = () => {
    if (isMobile) return { scale: 0.18, position: [0, -2, 0] }; // Moved down more
    if (isTablet) return { scale: 0.25, position: [0, -1, 0] };
    return { scale: 0.35, position: [0.5, -0.5, 0] };
  };

  const astronautProps = getAstronautProps();

  return (
    <section className="relative flex flex-col items-center justify-center w-full min-h-screen overflow-hidden md:flex-row md:items-start md:justify-start">
      <div className="relative z-20 w-full">
        <HeroText />
      </div>
      <ParallaxBackground />
      <figure
        className="absolute inset-0 z-0 w-full h-full pointer-events-none"
      >
        <Canvas camera={{ position: [0, 1, 3] }}>
          <Suspense fallback={<Loader />}>
            <Float>
              <Astronaut {...astronautProps} />
            </Float>
            <Rig />
          </Suspense>
        </Canvas>
      </figure>
    </section>
  );
};

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
}

export default Hero;
