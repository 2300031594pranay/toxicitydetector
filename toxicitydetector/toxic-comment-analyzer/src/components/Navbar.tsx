import { Shield } from "lucide-react";

const Navbar = () =>
<nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
    <div className="container mx-auto flex h-16 items-center justify-between px-6">
      <div className="flex items-center gap-2.5">
        <div className="gradient-primary rounded-lg p-1.5">
          <Shield className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold tracking-tight text-primary">ToxicityAI
        </span>
      </div>
      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <a href="#analyze" className="transition-colors hover:text-foreground">Analyze</a>
        <a href="#how-it-works" className="transition-colors hover:text-foreground">How It Works</a>
      </div>
    </div>
  </nav>;


export default Navbar;