import { motion } from "motion/react";
import { Sparkles, Minus } from "lucide-react";
import { ComparisonTableData } from "../types";

interface Props {
  data: ComparisonTableData;
}

export function ComparisonView({ data }: Props) {
  return (
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-xl shadow-gray-200/20"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-gray-100">
                {data.headers.map((header, i) => (
                  <th 
                    key={i} 
                    className={`p-6 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400 ${i === 0 ? 'bg-gray-50/50' : ''} whitespace-nowrap`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.rows.map((row, i) => (
                <tr key={i} className="group hover:bg-blue-50/30 transition-colors">
                  {data.headers.map((header, j) => {
                    const key = header === 'Feature' || header === 'feature' ? 'feature' : header;
                    const val = row[key];
                    
                    return (
                      <td 
                        key={j} 
                        className={`p-6 text-[15px] text-gray-600 ${j === 0 ? 'font-bold text-gray-900 bg-gray-50/30' : ''}`}
                      >
                        {val || <Minus className="w-4 h-4 text-gray-200" />}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-50/50 p-10 rounded-[32px] border border-gray-100"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Analysis Summary</h3>
        </div>
        <p className="text-xl text-gray-700 leading-relaxed font-medium italic">
          "{data.summary}"
        </p>
      </motion.div>
    </div>
  );
}
