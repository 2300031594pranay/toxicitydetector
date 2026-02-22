import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AnalyzeSection from "@/components/AnalyzeSection";
import HowItWorks from "@/components/HowItWorks";

const Index = () =>
<div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <AnalyzeSection />
    <HowItWorks />
    <footer className="border-t border-border/50 py-8 text-center text-sm text-muted-foreground">ToxicityAI — Built with Machine Learning

  </footer>
  </div>;


export default Index;