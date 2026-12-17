export default function CuisineFlag({ tag }: { tag: string }) {
  if (tag === "Thai") return <i aria-hidden />;
  return (
    <svg aria-hidden viewBox="0 0 30 20" width="5cqw" style={{ marginBottom: ".7cqw" }}>
      <rect width="30" height="20" fill="white" />
      {tag === "Chinese" && (
        <g>
          <rect width="30" height="20" fill="#de2910" />
          <path fill="#ffde00" d="M5 2 6 4h2L6.4 5.5 7 8 5 6.5 3 8l.6-2.5L2 4h2Z M10 1h1.5v1.5H10z M12 3h1.5v1.5H12z M12 6h1.5v1.5H12z M10 8h1.5v1.5H10z" />
        </g>
      )}
      {tag === "Japanese" && (
        <g>
          <rect width="30" height="20" fill="white" />
          <circle cx="15" cy="10" r="6" fill="#bc002d" />
        </g>
      )}
      {tag === "Korean" && (
        <g>
          <rect width="30" height="20" fill="white" />
          <g transform="translate(15 10) rotate(34)">
            <circle r="5" fill="#0047a0" />
            <path d="M-5 0a5 5 0 0 1 10 0a2.5 2.5 0 0 0-5 0a2.5 2.5 0 0 1-5 0" fill="#cd2e3a" />
            <path stroke="black" d="M-11-3v6m1.6-6v6m1.6-6v6M8-3v2.5m0 1v2.5M9.6-3v2.5m0 1v2.5M11-3v2.5m0 1v2.5" />
          </g>
          <path transform="translate(15 10) rotate(-34)" stroke="black" d="M-11-3v6M-9.5-3v2.5m0 1v2.5M-8-3v6M8-3v2.5m0 1v2.5M9.5-3v6M11-3v2.5m0 1v2.5" />
        </g>
      )}
      {(tag === "Mexican" || tag === "Italian") && (
        <g>
          <path fill={tag === "Mexican" ? "#006847" : "#009246"} d="M0 0h10v20H0z" />
          <path fill="#ce2b37" d="M20 0h10v20H20z" />
          {tag === "Mexican" && (
            <g>
              <path fill="#925629" d="M12 7l5 1 1 4-4-1z" />
              <path stroke="#45844c" fill="none" d="M12 10q3 7 6 0" />
            </g>
          )}
        </g>
      )}
      {tag === "Indian" && (
        <g>
          <path fill="#ff9933" d="M0 0h30v6.67H0z" />
          <path fill="#138808" d="M0 13.33h30V20H0z" />
          <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" />
          <path stroke="#000080" strokeWidth=".6" d="M12 10h6m-3-3v6m-2-5 4 4m-4 0 4-4" />
        </g>
      )}
      {tag === "Vietnamese" && (
        <g>
          <rect width="30" height="20" fill="#da251d" />
          <path fill="#ff0" d="M15 4l1.4 4.2H21l-3.7 2.7 1.4 4.3-3.7-2.6-3.7 2.6 1.4-4.3L9 8.2h4.6Z" />
        </g>
      )}
      {tag === "American" && (
        <g>
          <path stroke="#b22234" strokeWidth="1.54" d="M0 .77h30M0 3.85h30M0 6.92h30M0 10h30M0 13.08h30M0 16.15h30M0 19.23h30" />
          <rect width="13" height="10.77" fill="#3c3b6e" />
          <path stroke="white" strokeDasharray="1 1" d="M1 2h11M2 4h9M1 6h11M2 8h9" />
        </g>
      )}
    </svg>
  );
}
