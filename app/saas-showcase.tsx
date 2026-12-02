import Image from "next/image";
import {
  BarChart3,
  Check,
  ClipboardList,
  MessageSquareQuote,
  Package,
  Pause,
  Play,
  QrCode,
  ReceiptText,
  Store,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { BlitzMark } from "./brand";
import { useShowcaseProgress } from "./motion";
import { formatDA, type FeatureId, type OpenFeature } from "./offerings";

const steps = [
  {
    id: "ventes",
    tab: "Ventes",
    icon: Target,
    title: "Optimisez vos campagnes",
    description: "Sponsorisez votre page de commande BlitzPOS. Les achats validés en caisse guident vos campagnes Facebook et Instagram vers les personnes les plus susceptibles de commander.",
    href: "#module-ventes",
  },
  {
    id: "avis",
    tab: "Avis QR",
    icon: QrCode,
    title: "Écoutez les clients qui ont commandé",
    description: "Imprimez un QR code sur le ticket pour que chaque client puisse partager librement son expérience après le repas.",
    href: "#produits",
    feature: "avis-qr",
  },
  {
    id: "pilotage",
    tab: "Pilotage",
    icon: Store,
    title: "Gérez votre restaurant à distance",
    description: "Suivez le chiffre d’affaires, le gaspillage, les pointages et les écarts de caisse depuis votre téléphone, où que vous soyez.",
    href: "#pilotage",
  },
  {
    id: "analyses",
    tab: "Analyses",
    icon: BarChart3,
    title: "Comprenez vos marges",
    description: "Comparez les ventes, les marges par plat et les heures de pointe pour décider avec vos chiffres.",
    href: "#produits",
    feature: "analytics",
  },
] as const satisfies readonly {
  id: string;
  tab: string;
  icon: typeof Target;
  title: string;
  description: string;
  href: string;
  feature?: FeatureId;
}[];

type StepId = (typeof steps)[number]["id"];

function SaasPreview({ step }: { step: StepId }) {
  switch (step) {
    case "ventes":
      return (
        <div className="saas-preview-content saas-ads-preview">
          <div>
            <h3>Du ticket à vos campagnes</h3>
            <ol className="saas-flow">
              <li><ReceiptText size={19} aria-hidden="true" /> Commande en ligne reçue</li>
              <li><Check size={19} aria-hidden="true" /> Achat validé en caisse</li>
              <li><Target size={19} aria-hidden="true" /> Signal d’achat transmis à Meta Ads</li>
            </ol>
            <div className="saas-platforms">
              <span>Facebook Ads</span>
              <span>Instagram Ads</span>
            </div>
          </div>
          <div className="saas-ads-photo">
            <Image src="/images/cartes/optimisation.webp" alt="Une commande validée reliée aux logos de Facebook Ads et Instagram Ads." fill sizes="(max-width: 760px) 42vw, 230px" />
          </div>
        </div>
      );
    case "avis":
      return (
        <div className="saas-preview-content">
          <h3>Un QR code sur chaque ticket</h3>
          <div className="saas-review-preview">
            <div className="saas-ticket">
              <ReceiptText size={23} aria-hidden="true" />
              <strong>Ticket #084</strong>
              <QrCode size={54} aria-hidden="true" />
              <small>Scannez pour donner votre avis</small>
            </div>
            <div className="saas-review-questions">
              <strong>Comment s’est passé votre repas ?</strong>
              <ul><li>Accueil et service</li><li>Temps d’attente</li><li>Qualité des plats</li></ul>
            </div>
          </div>
          <p className="preview-note">Exemple de ticket et de questionnaire.</p>
        </div>
      );
    case "pilotage":
      return (
        <div className="saas-preview-content">
          <h3>Votre restaurant, où que vous soyez</h3>
          <dl className="saas-metrics">
            <div><dt>Chiffre d’affaires</dt><dd>{formatDA(86400)}</dd></div>
            <div><dt>Commandes du jour</dt><dd>124</dd></div>
          </dl>
          <ul className="saas-status">
            <li><Package size={19} aria-hidden="true" /> Gaspillage enregistré <strong>2,4 kg</strong></li>
            <li><Users size={19} aria-hidden="true" /> Employés présents <strong>6 sur 7</strong></li>
            <li><Wallet size={19} aria-hidden="true" /> Écart de caisse <strong>{formatDA(-850)}</strong></li>
            <li><ClipboardList size={19} aria-hidden="true" /> Rapport de fin de journée <strong>Disponible</strong></li>
          </ul>
          <p className="preview-note">Exemple de tableau de bord.</p>
        </div>
      );
    case "analyses":
      return (
        <div className="saas-preview-content">
          <h3>Ventes, marges et activité</h3>
          <dl className="saas-metrics">
            <div><dt>Ticket moyen</dt><dd>{formatDA(697)}</dd></div>
            <div><dt>Service le plus chargé</dt><dd>Midi</dd></div>
          </dl>
          <ul className="saas-status">
            <li>Smash burger <strong>Marge +{formatDA(320)}</strong></li>
            <li>Formule du midi <strong>Marge −{formatDA(70)}</strong></li>
          </ul>
          <p className="preview-note">Exemple de rapport d’analyse.</p>
        </div>
      );
  }
}

export function SaasShowcase({ children, onFeature }: { children: ReactNode; onFeature: OpenFeature }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = steps[active];
  const feature = "feature" in step ? step.feature : undefined;
  const advance = useCallback(() => setActive((index) => (index + 1) % steps.length), []);

  useShowcaseProgress(panelRef, ringRef, active, playing, advance);

  function selectStep(index: number) {
    setPlaying(false);
    setActive(index);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destination: Record<string, number> = {
      ArrowLeft: (index - 1 + steps.length) % steps.length,
      ArrowRight: (index + 1) % steps.length,
      Home: 0,
      End: steps.length - 1,
    };
    const next = destination[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectStep(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="saas-showcase" id="saas" aria-labelledby="saas-title" tabIndex={-1}>
      <div className="container saas-overview">
        <div className="saas-heading" data-scroll-reveal>
          <span className="saas-heading-mark" aria-hidden="true"><BlitzMark /></span>
          <h2 id="saas-title">Le SaaS pensé pour les restaurants en Algérie.</h2>
          <p>Vos commandes, vos avis et vos chiffres pour développer votre restaurant et le gérer où que vous soyez.</p>
        </div>
        <div className="saas-deck">
          <div className="saas-dashboard" ref={panelRef}>
            <div className="saas-tabs-row">
              <div className="saas-tabs" role="tablist" aria-label="Fonctions BlitzPOS">
                {steps.map(({ id, tab, icon: Icon }, index) => (
                  <button type="button" role="tab" id={`saas-tab-${id}`} key={id}
                    ref={(node) => { tabs.current[index] = node; }}
                    tabIndex={active === index ? 0 : -1}
                    aria-selected={active === index}
                    aria-controls="saas-preview"
                    onFocus={() => setPlaying(false)}
                    onClick={() => selectStep(index)}
                    onKeyDown={(event) => handleTabKey(event, index)}
                  >
                    <Icon size={16} aria-hidden="true" /> {tab}
                  </button>
                ))}
              </div>
              <button type="button" className="saas-player icon-button" aria-label={playing ? "Mettre la présentation en pause" : "Relancer la présentation"}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
              </button>
            </div>
            <div className="saas-dashboard-panel" id="saas-preview" role="tabpanel" aria-labelledby={`saas-tab-${step.id}`}>
              <SaasPreview step={step.id} />
            </div>
          </div>
          <div className="saas-steps">
            <h3>De la commande à la décision.</h3>
            <ol>
              {steps.map(({ id, title }, index) => (
                <li key={id}>
                  <button type="button" aria-pressed={active === index} onFocus={() => setPlaying(false)} onClick={() => selectStep(index)}>
                    <span className="saas-step-number" aria-hidden="true">
                      <svg viewBox="0 0 44 44" aria-hidden="true">
                        <circle cx="22" cy="22" r="19.5" />
                        {index === active && <circle className="saas-progress" ref={ringRef} cx="22" cy="22" r="19.5" pathLength="100" strokeDasharray="100" strokeDashoffset="100" />}
                      </svg>
                      {index < active ? <Check size={17} /> : index + 1}
                    </span>
                    {title}
                  </button>
                </li>
              ))}
            </ol>
            <p className="saas-step-description">{step.description}</p>
            <a className="text-link" href={step.href} aria-haspopup={feature ? "dialog" : undefined} onClick={feature ? (event) => onFeature(feature, event) : undefined}>Voir le module</a>
          </div>
        </div>
      </div>
      <div className="saas-detail-modules">{children}</div>
    </section>
  );
}

export function TestimonialsSection({ onFeature }: { onFeature: OpenFeature }) {
  return (
    <section className="container testimonials-section" id="temoignages" aria-labelledby="testimonials-title" tabIndex={-1}>
      <div className="testimonials-panel" data-scroll-reveal>
        <div>
          <h2 id="testimonials-title">La parole aux restaurateurs.</h2>
          <p>Témoignages à venir.</p>
        </div>
        <div className="testimonials-action">
          <MessageSquareQuote size={29} strokeWidth={1.6} aria-hidden="true" />
          <a className="text-link" href="#produits" aria-haspopup="dialog" onClick={(event) => onFeature("avis-qr", event)}>Découvrir les avis clients par QR code</a>
        </div>
      </div>
    </section>
  );
}
