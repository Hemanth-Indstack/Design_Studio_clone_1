import { motion } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp } from "../animations/variants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="pt-32 pb-28 relative overflow-hidden"
    >
      {/* Background slab — studio neutral */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-stone-100 -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-8 items-center">
        
        {/* Text Block */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-5 md:col-start-2"
        >
          <h1 className="text-4xl md:text-5xl leading-tight font-light tracking-tight">
            A design studio
            <br />
            focused on clarity
          </h1>

          <p className="mt-7 text-stone-600 max-w-sm leading-relaxed">
            We work at the intersection of structure, visual rhythm,
            and restraint — creating identities and interfaces that
            feel deliberate, not decorative.
          </p>
        </motion.div>

        {/* Image Anchor — studio editorial */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-6 md:col-start-7"
        >
          <img
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
            alt="Design studio workspace"
            className="w-full h-[440px] object-cover"
          />
        </motion.div>
      </div>

      {/* Secondary editorial note */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 mt-20"
      >
        <div className="max-w-md text-sm text-stone-500 leading-relaxed">
          Our work prioritizes hierarchy, proportion, and calm motion —
          allowing brands to communicate without noise.
        </div>
      </motion.div>
    </section>
  );
}
