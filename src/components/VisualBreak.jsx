import { motion } from "framer-motion";
import { fadeUp, fadeDown, fadeLeft } from "../animations/variants";

export default function VisualBreak() {
  return (
    <section
      id="details"
      className="py-36 relative overflow-hidden"
    >
      {/* Background depth slab — studio neutral */}
      <div className="absolute inset-y-0 left-0 w-1/3 bg-stone-100 -z-10" />

      <div className="max-w-7xl mx-auto px-6 space-y-32">

        {/* IMAGE-LED VISUAL BREAK */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl"
        >
          <img
            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
            alt="Design studio workspace"
            className="w-full h-[520px] object-cover"
          />
        </motion.div>

        {/* DETAILS — studio mindset */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* Quiet heading */}
          <motion.div
            variants={fadeDown}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-4 md:col-start-2"
          >
            <h3 className="text-2xl md:text-3xl font-light leading-snug tracking-tight">
              Design
              <br />
              is selective
            </h3>
          </motion.div>

          {/* Supporting text */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-5 md:col-start-7"
          >
            <p className="text-stone-600 leading-relaxed max-w-sm">
              We don’t try to say everything at once. Our work focuses on
              identifying what matters most, and giving it the space
              to communicate clearly.
            </p>

            <p className="mt-6 text-stone-600 leading-relaxed max-w-xs">
              Through structure, proportion, and restraint, we help
              brands express themselves with confidence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
