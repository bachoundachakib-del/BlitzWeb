import { BlitzMark } from "./brand";

export function PreviewHeader({ label }: { label: string }) {
  return (
    <div className="preview-header">
      <span className="preview-brand"><BlitzMark /> {label}</span>
      <span>Données de démonstration</span>
    </div>
  );
}
