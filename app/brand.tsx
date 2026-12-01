import Image from "next/image";

const topShape = "M591 227.1H847C895 227.1 931 258.1 931 298.1S900 368.1 854 367.1L662 361.1Q655 361.1 651 354.1L580 246.1Q573 234.1 583 229.1Q586 227.1 591 227.1Z";

export function Brand({ href = "#accueil" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="BlitzPOS, accueil">
      <Image src="/brand/Blitz-rounded.svg" alt="" width={145} height={51} />
    </a>
  );
}

export function BlitzMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="575 224 383 306" fill="currentColor" aria-hidden="true">
      <path d={topShape} />
      <path d="M577.1 469C577.1 430.2 619.3 400.2 671.8 397.8L858.5 388.1C912.9 385.7 956 415.6 956 457.7S913.8 528 857.5 528H645.6C604.3 528 577.1 504.6 577.1 469Z" />
    </svg>
  );
}

export function BlitzOutline({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="572 221 367 153" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d={topShape} pathLength={1} stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
