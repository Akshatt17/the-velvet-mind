import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { EMERGENCY, TELE_MANAS } from "@/data/helplines";

const CrisisBox = () => {
  return (
    <div className="glass-panel border-primary/20 p-6">
      <div className="flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <h2 className="font-semibold text-primary mb-2">Crisis Support</h2>
          <p className="text-sm text-foreground/80 mb-3">
            If you are in crisis or experiencing thoughts of self-harm, please reach out to a crisis helpline immediately. 
            This website is not a substitute for professional mental health care.
          </p>
          <div className="flex flex-wrap gap-x-3 text-sm">
            <a 
              href={TELE_MANAS.href}
              className="py-1.5 text-primary font-medium hover:underline"
            >
              {TELE_MANAS.label}
            </a>
            <span aria-hidden="true" className="py-1.5 text-muted-foreground">|</span>
            <a href={EMERGENCY.href} className="py-1.5 text-primary font-medium hover:underline">
              Emergency: call 112
            </a>
            <span aria-hidden="true" className="py-1.5 text-muted-foreground">|</span>
            <Link 
              to="/crisis"
              className="py-1.5 text-primary font-medium hover:underline"
            >
              View All Crisis Resources
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrisisBox;
