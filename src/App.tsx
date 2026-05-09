import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  ChevronRight, 
  RotateCcw, 
  Loader2, 
  LayoutList, 
  Table as TableIcon, 
  Target
} from 'lucide-react';
import { analyzeDecision } from './services/geminiService';
import { AnalysisType, DecisionAnalysis } from './types';
import { ProsConsView } from './components/ProsConsView';
import { ComparisonView } from './components/ComparisonView';
import { SWOTView } from './components/SWOTView';

export default function App() {
  const [decision, setDecision] = useState('');
  const [analysisType, setAnalysisType] = useState<AnalysisType>('pros-cons');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DecisionAnalysis | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!decision.trim()) return;

    setIsAnalyzing(true);
    setResult(null);
    try {
      const response = await analyzeDecision(decision, analysisType);
      setResult(response);
    } catch (error) {
      console.error('Error analyzing decision:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setDecision('');
  };

  const types = [
    { id: 'pros-cons', label: 'Pros & Cons', icon: <LayoutList className="w-4 h-4" /> },
    { id: 'comparison', label: 'Comparison', icon: <TableIcon className="w-4 h-4" /> },
    { id: 'swot', label: 'SWOT Analysis', icon: <Target className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans selection:bg-gray-900 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 z-50 flex items-center justify-between px-6 transition-all">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-gray-900 leading-none">The Tiebreaker</h1>
            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-md mt-1 inline-block">Labs</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-gray-600">AI Engine Ready</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-6 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="input-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4 text-center max-w-2xl mx-auto">
                <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                  Decide with <span className="text-gray-400">clarity.</span>
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Stuck between options? Describe your dilemma and let AI provide a structured breakdown to help you make the right move.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="group space-y-8 bg-white p-10 rounded-[32px] border border-gray-200/50 shadow-2xl shadow-gray-200/40 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 opacity-0 group-focus-within:opacity-100 transition-opacity" />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Describe your dilemma</label>
                    <span className="text-[10px] text-gray-300 font-medium italic">Gemini Pro 2.0</span>
                  </div>
                  <textarea
                    value={decision}
                    onChange={(e) => setDecision(e.target.value)}
                    placeholder="e.g., Should I move to San Francisco for a startup, or stay in Austin for stability?"
                    className="w-full min-h-[200px] p-0 text-2xl font-medium text-gray-900 placeholder:text-gray-200 border-none focus:ring-0 transition-all resize-none leading-tight"
                  />
                </div>

                <div className="space-y-4 pt-6 border-t border-gray-100">
                  <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">Analysis Method</label>
                  <div className="flex flex-wrap gap-2">
                    {types.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setAnalysisType(type.id as AnalysisType)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-300 font-semibold text-sm ${
                          analysisType === type.id
                            ? 'border-blue-600 bg-blue-600 text-white shadow-xl shadow-blue-200'
                            : 'border-gray-100 bg-gray-50 text-gray-500 hover:border-gray-200 hover:bg-white'
                        }`}
                      >
                        {type.icon}
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAnalyzing || !decision.trim()}
                  className="w-full h-16 bg-gray-900 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Synthesizing intelligence...
                    </>
                  ) : (
                    <>
                      Generate Analysis
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="result-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-8">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <div className="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-bold uppercase tracking-wider">
                      {types.find(t => t.id === result.type)?.label}
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-gray-900">{result.title}</h2>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  New Analysis
                </button>
              </div>

              <div className="min-h-[400px]">
                {result.type === 'pros-cons' && <ProsConsView data={result.data as any} />}
                {result.type === 'comparison' && <ComparisonView data={result.data as any} />}
                {result.type === 'swot' && <SWOTView data={result.data as any} />}
              </div>

              {/* Action Suggestion */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
                className="mt-20 p-10 rounded-[40px] bg-white border border-gray-100 text-gray-900 space-y-6 shadow-sm border-t-8 border-t-blue-600"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600">Strategic Conclusion</span>
                </div>
                <h3 className="text-2xl font-bold leading-tight">The outcome of this reflection points to a clearer horizon.</h3>
                <p className="text-gray-500 text-lg leading-relaxed max-w-2xl">
                  By distilling the complexity of your dilemma into these structured pillars, the logical weight of each factor becomes apparent. Trust the data, but listen to the intuition that guided you to ask the question.
                </p>
                <div className="pt-4 flex items-center gap-4">
                  <button onClick={() => window.print()} className="text-sm font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest">Download PDF</button>
                  <div className="w-1 h-1 rounded-full bg-gray-200" />
                  <button className="text-sm font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest">Share Analysis</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

