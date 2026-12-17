// Each drawing has its own contour and divider. Only the ink changes frames.
const frames = [
  "M24 4 Q105 1 178 5 T337 4 Q356 4 356 24 Q353 105 357 193 T355 361 L356 455 Q357 477 335 476 Q252 473 163 477 T24 475 Q4 476 4 455 Q7 363 3 281 T5 119 L4 24 Q3 4 24 4Z M5 288 Q91 283 172 289 T355 287",
  "M23 5 Q87 7 169 3 T339 5 Q355 3 355 22 Q358 116 354 198 T357 367 L355 458 Q354 475 337 475 Q263 479 176 475 T21 477 Q5 475 5 457 Q2 386 5 279 T3 111 L5 21 Q5 6 23 5Z M4 286 Q87 293 181 286 T356 290",
  "M26 3 Q119 4 192 6 T336 3 Q358 5 357 26 Q354 89 356 173 T354 354 L357 453 Q357 476 334 477 Q222 475 144 477 T25 474 Q2 476 3 454 Q5 349 4 256 T6 92 L3 25 Q3 3 26 3Z M4 290 Q120 286 205 290 T356 285",
  "M22 5 Q98 2 171 4 T338 5 Q355 6 355 23 Q357 138 355 221 T357 372 L354 456 Q356 476 336 474 Q271 477 190 475 T22 476 Q5 476 5 455 Q3 369 6 267 T4 132 L5 22 Q6 5 22 5Z M5 287 Q74 290 160 287 T355 289",
];

export default function InkOutline() {
  return (
    <svg viewBox="0 0 360 480" preserveAspectRatio="none" className="ink-outline ink-frames"
      fill="none" stroke="currentColor" strokeWidth="4.4" strokeLinecap="round" aria-hidden="true">
      {frames.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
