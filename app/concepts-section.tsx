import Image from "next/image";
import { useRef, useState } from "react";
import { useContentMotion } from "./motion";
import { concepts, type ConceptId } from "./offerings";

const displayOrder: ConceptId[] = [
  "restaurant", "pizzeria", "fast-food", "sushi", "grillades", "gastronomie",
  "coffee-shop", "patisseries", "food-truck", "takeaway", "chains",
];

export function ConceptsSection({
  selected,
  onConcept,
}: {
  selected: ConceptId;
  onConcept: (id: ConceptId) => void;
}) {
  const [hovered, setHovered] = useState<ConceptId | null>(null);
  const [focused, setFocused] = useState<ConceptId | null>(null);
  const [photoRequested, setPhotoRequested] = useState(false);
  const preview = hovered ?? focused;
  const mobilePreview = preview ?? (photoRequested || selected !== concepts[0].id ? selected : null);
  const mobilePhoto = concepts.find(({ id }) => id === mobilePreview)?.image;
  const photoRef = useRef<HTMLDivElement>(null);

  useContentMotion(photoRef, mobilePhoto ?? false, "img");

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
                data-preview={preview === id}
                onClick={() => {
                  setPhotoRequested(true);
                  onConcept(id);
                }}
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
        {mobilePhoto && (
          <div className="concept-mobile-photo" ref={photoRef} aria-hidden="true">
            <Image src={mobilePhoto} alt="" fill sizes="(max-width: 550px) 90vw, 500px" />
          </div>
        )}
      </div>
    </section>
  );
}
