import { motion } from "framer-motion";
import { fadeUp, fadeRight } from "../animations/variants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-36 relative overflow-hidden"
    >
      {/* Background grounding slab — studio neutral */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-stone-50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-y-24">
        
        {/* Editorial intro */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-5 md:col-start-2"
        >
          <h2 className="text-3xl md:text-4xl font-light leading-snug tracking-tight">
            Start a
            <br />
            conversation
          </h2>

          <p className="mt-8 text-stone-600 max-w-sm leading-relaxed">
            If you’re working on something considered and long-term,
            we’d be interested in hearing about it. This is the
            beginning of a discussion, not a transaction.
          </p>
        </motion.div>

        {/* Form — integrated, not boxed */}
        <motion.form
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-4 md:col-start-8 space-y-12"
        >
          <div>
            <label className="block text-sm text-stone-500 mb-2">
              Your name
            </label>
            <input
              type="text"
              className="w-full border-b border-stone-300 focus:border-stone-800 outline-none py-2 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm text-stone-500 mb-2">
              Email address
            </label>
            <input
              type="email"
              className="w-full border-b border-stone-300 focus:border-stone-800 outline-none py-2 bg-transparent"
            />
          </div>

          <div>
            <label className="block text-sm text-stone-500 mb-2">
              Project context
            </label>
            <textarea
              rows="3"
              className="w-full border-b border-stone-300 focus:border-stone-800 outline-none py-2 bg-transparent resize-none"
            />
          </div>

          <button
            type="submit"
            className="text-sm tracking-wide text-stone-700 hover:text-stone-900 transition"
          >
            Send enquiry →
          </button>
        </motion.form>
      </div>
    </section>
  );
}
