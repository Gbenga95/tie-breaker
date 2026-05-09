import { motion } from "motion/react";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { ProsConsData } from "../types";

interface Props {
  data: ProsConsData;
}

export function ProsConsView({ data }: Props) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Pros */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <CheckCircle2 className="w-24 h-24 text-emerald-600" />
          </div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-gray-900 uppercase tracking-[0.1em] text-xs font-bold text-emerald-600">Pros & Advantages</h3>
          </div>
          <motion.ul 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-5"
          >
            {data.pros.map((pro, i) => (
              <motion.li key={i} variants={item} className="flex gap-4 group/item">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover/item:scale-150 transition-transform flex-shrink-0" />
                <p className="text-gray-600 text-[15px] leading-relaxed select-none">{pro}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Cons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <XCircle className="w-24 h-24 text-rose-600" />
          </div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <XCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-gray-900 uppercase tracking-[0.1em] text-xs font-bold text-rose-600">Cons & Risks</h3>
          </div>
          <motion.ul 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-5"
          >
            {data.cons.map((con, i) => (
              <motion.li key={i} variants={item} className="flex gap-4 group/item">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 group-hover/item:scale-150 transition-transform flex-shrink-0" />
                <p className="text-gray-600 text-[15px] leading-relaxed select-none">{con}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Narrative Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gray-50/50 p-10 rounded-[32px] border border-gray-100 relative"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Synthesis</h3>
        </div>
        <p className="text-xl text-gray-700 leading-relaxed font-medium italic">
          "{data.summary}"
        </p>
      </motion.div>
    </div>
  );
}
