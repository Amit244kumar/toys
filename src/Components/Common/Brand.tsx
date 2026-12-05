import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
export function Logo({ to = "/", compact = false }: { to?: string; compact?: boolean }) {
  return (
    <Link to={to} className={`brand ${compact ? "brand-compact" : ""}`} aria-label="PlayNest home">
      <span className="brand-mark">
        p<span>n</span>
        <i />
      </span>
      <span>
        play<span>nest</span>
        <Sparkles size={19} />
      </span>
    </Link>
  );
}
