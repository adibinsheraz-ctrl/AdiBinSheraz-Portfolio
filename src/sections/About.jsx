import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/FrameWorks";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="w-full c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="relative flex items-end overflow-hidden grid-default-color grid-1 h-[20rem] md:h-full">
          <img
            src="assets/coding-pov.png"
            className="absolute scale-[1.5] sm:scale-[1.75] right-0 -top-[1rem] md:scale-[2.5] lg:scale-[3] md:left-50 md:inset-y-10 max-w-none"
            alt="coding pov"
          />
          <div className="z-10">
            <p className="headtext font-bold">Hi, I'm Adi Bin Sheraz</p>
            <p className="subtext text-xs sm:text-sm md:text-base">
              I am a passionate full-stack web developer with over 4 years of
              experience building responsive, scalable, and visually engaging
              web applications.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo opacity-50" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2 h-[15rem] md:h-full overflow-hidden">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full relative"
          >
            <p className="flex items-end text-3xl sm:text-4xl lg:text-5xl text-gray-500/30 font-black uppercase">
              Code is Craft
            </p>
            <Card
              style={{ rotate: "75deg", top: "10%", left: "5%" }}
              text="GRASP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "50%", left: "40%" }}
              text="SOLID"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "10%", left: "70%" }}
              text="Design Patterns"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "45%", left: "0%" }}
              text="Design Principles"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "5%", left: "38%" }}
              text="SRP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="assets/logos/csharp-pink.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              image="assets/logos/dotnet-pink.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              image="assets/logos/blazor-pink.png"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3 h-[15rem] md:h-full">
          <div className="z-10 w-full sm:w-[60%]">
            <p className="headtext font-bold">Time Zone</p>
            <p className="subtext">
              Based in Pakistan (PKT – UTC +5), open to remote work
              worldwide
            </p>
          </div>
          <figure className="absolute -right-10 md:right-0 bottom-0 md:top-[10%] scale-75 md:scale-100 opacity-50 md:opacity-100">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4 h-[12rem] md:h-full">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext font-bold">
              Want to start a project?
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5 h-[20rem] md:h-full">
          <div className="z-10 w-full sm:w-[50%]">
            <p className="headText font-bold text-xl">Tech Stack</p>
            <p className="subtext">
              I specialize in a variety of languages, frameworks, and tools that
              allow me to build robust and scalable applications.
            </p>
          </div>
          <div className="absolute inset-y-0 right-0 md:inset-y-9 w-1/2 md:w-full h-full md:start-[50%] scale-75 sm:scale-100 md:scale-125 overflow-hidden">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
