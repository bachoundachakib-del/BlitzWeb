import { Zap } from "lucide-react";

export function PreviewHeader({ label }: { label: string }) {
  return (
    <div className="preview-header">
      <span className="preview-brand"><Zap size={15} fill="currentColor" aria-hidden="true" /> {label}</span>
      <span>Données de démonstration</span>
    </div>
  );
}
