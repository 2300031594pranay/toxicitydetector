import { motion } from "framer-motion";
import { FileText, Cpu, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Input Text",
    description: "Paste any comment, tweet, or message you want to analyze for toxicity.",
  },
  {
    icon: Cpu,
    title: "AI Processing",
    description: "Our ML model uses TF-IDF vectorization and logistic regression to classify the text.",
  },
  {
    icon: BarChart3,
    title: "Get Results",
    description: "Receive a prediction with category and confidence score in seconds.",
  },
];

const HowItWorks = () => (
  <section id="how-it-works" className="border-t border-border/50 py-24">
    <div className="container mx-auto px-6">
      <h2 className="mb-2 text-center text-3xl font-bold">How It Works</h2>
      <p className="mb-14 text-center text-muted-foreground">
        Three simple steps to detect toxic content
      </p>

      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="gradient-card rounded-2xl border border-border/50 p-6 text-center shadow-md"
          >
            <div className="gradient-primary mx-auto mb-4 inline-flex rounded-xl p-3">
              <step.icon className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
