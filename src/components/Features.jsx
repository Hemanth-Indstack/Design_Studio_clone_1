import { motion } from "framer-motion";
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  scaleIn,
} from "../animations/variants";

export default function Features() {
  return (
    <section
      id="features"
      className="py-32 relative overflow-hidden"
    >
      {/* Soft background interruption — studio neutral */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-stone-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 space-y-40">

        {/* FEATURE 01 — thinking first */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-5 md:col-start-2"
          >
            <h3 className="text-2xl md:text-3xl font-light leading-snug tracking-tight">
              Structure
              <br />
              before style
            </h3>

            <p className="mt-6 text-stone-600 max-w-sm leading-relaxed">
              We begin by understanding hierarchy and intent.
              Visual decisions come later — guided by clarity,
              not trends or decoration.
            </p>
          </motion.div>

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-4 md:col-start-8"
          >
            <img
              src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
              alt="Design structure exploration"
              className="w-full h-[300px] object-cover"
            />
          </motion.div>
        </div>

        {/* FEATURE 02 — composition & imbalance */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-6 md:col-start-2 md:mt-24"
          >
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
              alt="Design studio working process"
              className="w-full h-[420px] object-cover"
            />
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-4 md:col-start-9"
          >
            <h3 className="text-2xl md:text-3xl font-light leading-snug tracking-tight">
              Balance is
              <br />
              negotiated
            </h3>

            <p className="mt-6 text-stone-600 max-w-xs leading-relaxed">
              Perfect symmetry feels resolved too quickly.
              We use controlled imbalance to create tension,
              movement, and visual interest.
            </p>
          </motion.div>
        </div>

        {/* FEATURE 03 — motion philosophy */}
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-4 md:col-start-3"
          >
            <h3 className="text-xl md:text-2xl font-light tracking-tight">
              Motion
              <br />
              with intent
            </h3>

            <p className="mt-4 text-stone-600 text-sm max-w-xs leading-relaxed">
              Animation is used sparingly and purposefully —
              to support hierarchy, guide attention,
              and reinforce structure.
            </p>
          </motion.div>

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-5 md:col-start-7"
          >
            <img
              src="https://images.unsplash.com/photo-1500534623283-312aade485b7"
              alt="Editorial motion study"
              className="w-full h-[260px] object-cover"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
