import { useId } from "react";

const ink = "#2a2220";
const cream = "#fff2cf";
const ginger = "#eb832e";
const charcoal = "#423837";

function CalicoHead() {
  const head = "M26 51Q26 39 30 28Q31 24 35 26Q43 29 50 35Q60 32 71 35Q80 28 87 26Q90 25 91 29Q94 40 94 51C115 80 86 91 60 91C32 91 6 80 26 51Z";
  return (
    <>
      <path fill={cream} d="M34 109Q35 89 44 80H76Q85 91 86 109Z" />
      <path fill="#cb3922" d="M36 82L83 81L80 94Q61 100 39 94Z" />
      <circle cx="60" cy="98.5" r="6.5" fill="#ffcb49" />
      <path d="M60 101V104M59 100H61" />
      <g transform="translate(60 58) rotate(-4) scale(.89 .92) translate(-60 -57)">
        <path fill={cream} d={head} />
        <g stroke="none">
          <path fill={ginger} d="M26 51Q26 39 30 28Q31 24 35 26Q43 29 50 35L53 34Q53 48 40 50Q25 52 21 62Z" />
          <path fill={charcoal} d="M66 34L71 35Q80 28 87 26Q90 25 91 29Q94 40 94 51L99 64Q94 52 80 51Q69 50 66 34Z" />
          <path fill="#feaa80" d="M33 45Q33 40 35 34L43 40ZM78 40L86 34Q88 40 87 45Z" />
          <path fill={ginger} d="M55 34L59 34L57 43Q56 46 55 42ZM62 34H65L64 41Q63 44 62 41Z" />
          {[43, 77].map(x => (
            <g key={x}>
              <ellipse cx={x} cy="60" rx="4.6" ry="6.1" fill={ink} />
              <circle cx={x - 1} cy="58" r="1.55" fill={cream} />
              <ellipse cx={x < 60 ? 39 : 81} cy="70" rx="5" ry="2.7" fill="#ffb181" />
            </g>
          ))}
        </g>
        <path d={head} />
        <path strokeWidth="2" d="M32 66L12 62M31 72L14 73M33 77L22 82M88 66L106 61M89 72L105 73M87 77L99 83" />
        <path fill={ink} stroke="none" d="M56 63Q60 61 64 63Q66 65 60 69Q54 65 56 63" />
        <path fill="#f68e71" strokeWidth="2.25" d="M54.5 72C55 84 65 84 66 72L60 68Z" />
        <path d="M50 70Q55 76 60 68Q65 76 70 70" />
      </g>
    </>
  );
}

function CalicoTail() {
  const tail = "M47 89C41 57 83 61 74 41C70 32 58 33 53 42C47 54 30 47 36 34C47 10 85 14 92 38C101 69 67 68 70 89";
  return (
    <>
      <path fill={cream} d="M17 101Q24 76 59 76Q93 76 103 105V118H17Z" />
      <path stroke="none" fill={charcoal} d="M16 110Q22 80 48 77Q35 82 40 98L36 95L37 104Z" />
      <path stroke="none" fill={ginger} d="M73 77Q92 80 102 102L85 104Q80 101 83 95L79 97Q81 87 73 77Z" />
      <g transform="translate(-1 5)">
        <path fill={ginger} stroke="none" d={tail} />
        <g fill={charcoal} stroke="none">
          <path d="M53 42C47 54 30 47 36 34Q38 28 46 23Q55 23 60 36Z" />
          <path d="M66 18Q76 25 72 38L66 36Q68 27 60 19Z" />
          <path d="M85 26L91 35Q81 33 74 44L73 38Q75 29 85 26Z" />
          <path d="M74 47Q82 39 93 42L93 53Q84 48 71 54Z" />
          <path d="M68 55Q78 51 90 59L82 68Q76 60 61 60Z" />
          <path d="M57 63Q72 61 78 72L72 82Q68 69 50 70Z" />
          <path d="M47 76Q64 72 70 85Q60 81 47 85Z" />
        </g>
        <path fill={cream} stroke="none" d="M46 82Q59 77 70 84L70 90H46Z" />
        <path d={tail} />
      </g>
      <path strokeWidth="2.2" d="M32 52Q23 45 29 34M25 56Q21 53 21 47" />
    </>
  );
}

export default function CoinArt({ className, tails = false }: { className?: string; tails?: boolean }) {
  const field = useId();
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true"
      fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <clipPath id={field}><circle cx="60" cy="60" r="47" /></clipPath>
      </defs>
      <circle cx="60" cy="60" r="58.4" fill="#d99535" />
      <circle cx="60" cy="59" r="56.5" fill="#ffda79" stroke="none" />
      <path stroke="#fff0a8" strokeWidth="2.2" d="M5 50A56 56 0 0 1 67 5" />
      <circle cx="60" cy="60" r="52" strokeWidth="2.6" strokeDasharray=".4 6.4" stroke="#995326" />
      <g clipPath={`url(#${field})`}>
        <circle cx="60" cy="60" r="47" fill={tails ? "#83c8be" : "#d8462c"} stroke="none" />
        {tails ? <CalicoTail /> : <CalicoHead />}
      </g>
      <circle cx="60" cy="60" r="47" strokeWidth="2.4" />
    </svg>
  );
}
