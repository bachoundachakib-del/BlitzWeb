import Image from "next/image";
import { useRef, useState } from "react";
import { useContentMotion } from "./motion";
import { concepts, features, type ConceptId, type FeatureId } from "./offerings";

const displayOrder: ConceptId[] = [
  "restaurant", "pizzeria", "fast-food", "sushi", "grillades", "gastronomie",
  "coffee-shop", "patisseries", "food-truck", "takeaway", "chains",
];

export function ConceptsSection({
  selected,
  onConcept,
  onFeature,
}: {
  selected: ConceptId;
  onConcept: (id: ConceptId) => void;
  onFeature: (id: FeatureId) => void;
}) {
  const [hovered, setHovered] = useState<ConceptId | null>(null);
  const [focused, setFocused] = useState<ConceptId | null>(null);
  const preview = hovered ?? focused;
  const concept = concepts.find(({ id }) => id === selected) ?? concepts[0];
  const ConceptIcon = concept.icon;
  const detailRef = useRef<HTMLDivElement>(null);

  useContentMotion(detailRef, selected, ".concept-symbol, .concept-copy, .concept-links, .concept-mobile-photo");

  function clearPreview() {
    setHovered(null);
    setFocused(null);
  }

  return (
    <section className="concept-section" id="restaurants" aria-labelledby="concepts-title" tabIndex={-1}>
      <div className="container">
        <div className="concepts-heading">
          <div className="concept-photo-window" data-open={preview !== null} aria-hidden="true">
            {concepts.map(({ id, image }) => (
              <Image key={id} className="concept-photo-frame" data-visible={preview === id} src={image} alt="" fill sizes="210px" />
            ))}
          </div>
          <h2 id="concepts-title">À chaque restaurant sa façon de servir.</h2>
          <p>Explorez les outils adaptés à votre établissement, du comptoir à la salle.</p>
        </div>
        <div className="concept-select" aria-label="Types de restaurants" role="group" data-preview={preview !== null}>
          {displayOrder.map((id) => {
            const item = concepts.find((entry) => entry.id === id);
            if (!item) return null;
            return (
              <button
                key={id}
                aria-pressed={selected === id}
                aria-controls="concept-detail"
                data-preview={preview === id}
                onClick={() => onConcept(id)}
                onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(id); }}
                onPointerLeave={() => setHovered(null)}
                onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocused(id); }}
                onBlur={() => setFocused(null)}
                onKeyDown={(event) => { if (event.key === "Escape") clearPreview(); }}
              >
                {item.name}
              </button>
            );
          })}
        </div>
        <div className="concept-detail" id="concept-detail" ref={detailRef} aria-live="polite">
          <div className="concept-symbol"><ConceptIcon size={39} strokeWidth={1.55} aria-hidden="true" /></div>
          <div className="concept-mobile-photo" aria-hidden="true"><Image src={concept.image} alt="" fill sizes="(max-width: 760px) 90vw, 740px" /></div>
          <div className="concept-copy">
            <h3>{concept.title}</h3>
            <p>{concept.description}</p>
          </div>
          <div className="concept-links">
            {concept.features.map((id) => (
              <a key={id} href="#produits" onClick={() => onFeature(id)}>{features.find((feature) => feature.id === id)?.name}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
