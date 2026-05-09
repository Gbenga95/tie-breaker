import { motion } from "motion/react";
import { Target, AlertTriangle, Lightbulb, ShieldAlert, Sparkles } from "lucide-react";
import { SWOTData } from "../types";

interface Props {
  data: SWOTData;
}

export function SWOTView({ data }: Props) {
  const quadrants = [
    { title: 'Strengths', items: data.strengths, icon: <Target className="w-6 h-6" />, color: 'bg-indigo-50/50 border-indigo-100 text-indigo-700', iconBg: 'bg-indigo-100' },
    { title: 'Weaknesses', items: data.weaknesses, icon: <AlertTriangle className="w-6 h-6" />, color: 'bg-amber-50/50 border-amber-100 text-amber-700', iconBg: 'bg-amber-100' },
    { title: 'Opportunities', items: data.opportunities, icon: <Lightbulb className="w-6 h-6" />, color: 'bg-emerald-50/50 border-emerald-100 text-emerald-700', iconBg: 'bg-emerald-100' },
    { title: 'Threats', items: data.threats, icon: <ShieldAlert className="w-6 h-6" />, color: 'bg-rose-50/50 border-rose-100 text-rose-700', iconBg: 'bg-rose-100' },
  ];

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quadrants.map((q, i) => (
          <motion.div
            key={q.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${q.color} p-8 rounded-[32px] border flex flex-col group hover:shadow-lg hover:shadow-gray-200/20 transition-all duration-500`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={`${q.iconBg} w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500`}>
                {q.icon}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em]">{q.title}</h3>
            </div>
            <ul className="space-y-4 flex-grow">
              {q.items.map((item, idx) => (
                <li key={idx} className="text-[15px] leading-relaxed flex gap-3">
                  <div className="mt-2 w-1 h-1 rounded-full bg-current opacity-30 flex-shrink-0" />
                  <span className="opacity-80">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white p-10 rounded-[32px] border border-gray-100 shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] rotate-12">
          <Sparkles className="w-32 h-32 text-gray-900" />
        </div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Strategic Consensus</h3>
        </div>
        <p className="text-xl text-gray-700 leading-relaxed font-medium italic relative z-10">
          "{data.summary}"
        </p>
      </motion.div>
    </div>
  );
}
