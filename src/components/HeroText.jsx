import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";

const HeroText = () => {
  const words = ["Modern", "Performant", "Scalable"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };
  return (
    <div className="z-10 px-5 py-8 mt-20 text-center md:px-0 md:py-0 md:mt-32 lg:mt-40 md:text-left c-space">
      {/* Desktop View */}
      <div className="flex-col hidden md:flex">
        <motion.h1
          className="text-2xl font-medium lg:text-4xl"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi I'm{" "}
          <span className="font-black text-transparent bg-gradient-to-r from-orange via-coral to-aqua bg-clip-text">
            Adi Bin Sheraz
          </span>
        </motion.h1>
        <div className="flex flex-col items-start">
          <motion.p
            className="text-3xl font-medium sm:text-4xl md:text-5xl text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            A Developer <br /> Dedicated to Crafting
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words}
              className="text-5xl font-black text-white sm:text-6xl md:text-7xl lg:text-8xl"
            />
          </motion.div>
          <motion.p
            className="text-2xl font-medium sm:text-3xl md:text-4xl text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Web Solutions
          </motion.p>
        </div>
      </div>
      {/* Mobile View */}
      <div className="flex flex-col space-y-4 md:hidden">
        <motion.p
          className="text-2xl font-medium sm:text-3xl"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm{" "}
          <span className="font-black text-transparent bg-gradient-to-r from-orange via-coral to-aqua bg-clip-text">
            Adi Bin Sheraz
          </span>
        </motion.p>
        <div className="flex flex-col gap-2">
          <motion.p
            className="text-4xl font-black text-neutral-300 sm:text-5xl"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            Building
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          >
            <FlipWords
              words={words}
              className="text-5xl font-bold text-white sm:text-6xl"
            />
          </motion.div>
          <motion.p
            className="text-3xl font-black text-neutral-400 sm:text-4xl"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.8 }}
          >
            Web Applications
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default HeroText;
