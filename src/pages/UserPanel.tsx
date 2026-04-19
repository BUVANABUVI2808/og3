import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const UserPanel = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 grain">
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-40 pointer-events-none" />
      <div className="relative max-w-2xl text-center">
        <div className="mx-auto mb-8 h-20 w-20 rounded-full bg-gold shadow-glow-gold animate-pulse-gold flex items-center justify-center">
          <span className="font-display text-3xl text-primary-foreground font-bold">A</span>
        </div>
        <span className="text-xs uppercase tracking-[0.4em] text-primary">Welcome to Aurum</span>
        <h1 className="font-display text-5xl sm:text-6xl mt-4 mb-5">
          Your <span className="text-gold italic">User Panel</span>
        </h1>
        <p className="text-muted-foreground mb-10 leading-relaxed">
          This is where your premium gold trading dashboard will live. Connect your account,
          view live rates, and manage your portfolio with elegance.
        </p>
        <Link to="/">
          <Button variant="ghostGold" size="lg">
            <ArrowLeft size={16} /> Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default UserPanel;
