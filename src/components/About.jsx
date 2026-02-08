import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 relative overflow-hidden"
    >
      {/* Background offset slab */}
      <div className="absolute left-0 top-20 w-1/2 h-[70%] bg-neutral-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-y-20">
        
        {/* Editorial text block */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-6 md:col-start-2"
        >
          <h2 className="text-3xl md:text-4xl font-light leading-snug">
            Built like an editorial,
            <br />
            not assembled like a UI
          </h2>

          <p className="mt-8 text-neutral-600 max-w-md leading-relaxed">
            The layout language prioritizes hierarchy, rhythm, and visual
            tension. Spacing is intentional. Alignment is selective.
            Nothing exists merely to fill space.
          </p>

          <p className="mt-6 text-neutral-600 max-w-sm leading-relaxed">
            Each section behaves like a page in a magazine — independent,
            yet connected through pacing and restraint.
          </p>
        </motion.div>

        {/* Supporting image (not dominant) */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-4 md:col-start-8"
        >
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Editorial workspace"
            className="w-full h-[360px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
