import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const HeroSection = () => (
  <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden pt-16">
    {/* Background glow */}
    <div className="pointer-events-none absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

    <div className="container relative z-10 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          <Zap className="h-3.5 w-3.5" />
          AI-Powered Content Analysis
        </div>
        <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
          Detect <span className="text-gradient">Toxicity</span> in Real Time
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Analyze any text for toxic content using advanced machine learning.
          Identify insults, threats, hate speech, and more with high confidence.
        </p>
        <motion.a
          href="#analyze"
          className="gradient-primary glow-primary mt-8 inline-block rounded-xl px-8 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Start Analyzing
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
