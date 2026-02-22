import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, ShieldAlert, ShieldCheck } from "lucide-react";
import { analyzeToxicity, type PredictionResult } from "@/lib/toxicity";

const AnalyzeSection = () => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setResult(null);
    const res = await analyzeToxicity(text);
    setResult(res);
    setLoading(false);
  };

  const isToxic = result?.prediction === "Toxic";
  const confidencePct = result ? Math.round(result.confidence * 100) : 0;

  return (
    <section id="analyze" className="py-24">
      <div className="container mx-auto max-w-2xl px-6">
        <h2 className="mb-2 text-center text-3xl font-bold">Analyze Text</h2>
        <p className="mb-10 text-center text-muted-foreground">
          Paste or type any comment below to check for toxic content.
        </p>

        <div className="gradient-card rounded-2xl border border-border/50 p-6 shadow-lg">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a comment to analyze..."
            rows={5}
            className="w-full resize-none rounded-xl border border-border bg-muted/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />

          <motion.button
            onClick={handleAnalyze}
            disabled={!text.trim() || loading}
            className="gradient-primary glow-primary mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-primary-foreground disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Send className="h-4 w-4" />
                Analyze
              </>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className={`mt-8 rounded-2xl border p-6 shadow-lg ${
                isToxic
                  ? "border-destructive/30 glow-toxic gradient-card"
                  : "border-green-500/30 glow-safe gradient-card"
              }`}
            >
              <div className="mb-4 flex items-center gap-3">
                {isToxic ? (
                  <div className="gradient-toxic rounded-xl p-2.5">
                    <ShieldAlert className="h-6 w-6 text-primary-foreground" />
                  </div>
                ) : (
                  <div className="gradient-safe rounded-xl p-2.5">
                    <ShieldCheck className="h-6 w-6 text-primary-foreground" />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold">{result.prediction}</h3>
                  <p className="text-sm text-muted-foreground">
                    Category: <span className="font-medium text-foreground">{result.category}</span>
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Confidence</span>
                  <span className="font-mono font-semibold">{confidencePct}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidencePct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${isToxic ? "gradient-toxic" : "gradient-safe"}`}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AnalyzeSection;
