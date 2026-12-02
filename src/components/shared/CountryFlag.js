import { cx } from "@/utils/cx";

/**
 * Crisp circular country flag badges for the storefront currency selector.
 */
export function CountryFlag({ countryId, label, size = 20, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={label}
      className={cx(
        "shrink-0 rounded-full ring-1 ring-black/15 overflow-hidden",
        className
      )}
    >
      <defs>
        <clipPath id={`flag-clip-${countryId}`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-clip-${countryId})`}>{renderFlagPaths(countryId)}</g>
    </svg>
  );
}

function renderFlagPaths(id) {
  switch (id) {
    case "IN":
      return (
        <>
          <rect width="24" height="8" y="0" fill="#FF9933" />
          <rect width="24" height="8" y="8" fill="#FFFFFF" />
          <rect width="24" height="8" y="16" fill="#138808" />
          <circle cx="12" cy="12" r="2.6" fill="none" stroke="#1D3A8A" strokeWidth="0.9" />
          <circle cx="12" cy="12" r="0.8" fill="#1D3A8A" />
        </>
      );
    case "US":
      return (
        <>
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect y="0" width="24" height="3.2" fill="#B22234" />
          <rect y="6" width="24" height="3.2" fill="#B22234" />
          <rect y="12" width="24" height="3.2" fill="#B22234" />
          <rect y="18" width="24" height="3.2" fill="#B22234" />
          <rect y="22" width="24" height="2" fill="#B22234" />
          <rect width="12" height="12.5" fill="#3C3B6E" />
          <circle cx="3.5" cy="3.5" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="3.5" r="0.8" fill="#FFFFFF" />
          <circle cx="5.8" cy="6.5" r="0.8" fill="#FFFFFF" />
          <circle cx="3.5" cy="9.5" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="9.5" r="0.8" fill="#FFFFFF" />
        </>
      );
    case "AU":
    case "NZ":
      return (
        <>
          <rect width="24" height="24" fill="#012169" />
          <path d="M0 0L12 12M12 0L0 12" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0L12 12M12 0L0 12" stroke="#C8102E" strokeWidth="1" />
          <path d="M6 0V12M0 6H12" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M6 0V12M0 6H12" stroke="#C8102E" strokeWidth="1.8" />
          <circle cx="18" cy="7" r="1.3" fill={id === "NZ" ? "#C8102E" : "#FFFFFF"} />
          <circle cx="19" cy="15" r="1.3" fill={id === "NZ" ? "#C8102E" : "#FFFFFF"} />
          <circle cx="15" cy="18" r="1.1" fill={id === "NZ" ? "#C8102E" : "#FFFFFF"} />
        </>
      );
    case "GB":
      return (
        <>
          <rect width="24" height="24" fill="#012169" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.4" />
        </>
      );
    case "BR":
      return (
        <>
          <rect width="24" height="24" fill="#009739" />
          <polygon points="12,3 21,12 12,21 3,12" fill="#FEDD00" />
          <circle cx="12" cy="12" r="4.2" fill="#012169" />
          <path d="M8.5 11.5Q12 10.2 15.5 12.6" stroke="#FFFFFF" strokeWidth="0.9" fill="none" />
        </>
      );
    case "CA":
      return (
        <>
          <rect width="6" height="24" x="0" fill="#D80621" />
          <rect width="12" height="24" x="6" fill="#FFFFFF" />
          <rect width="6" height="24" x="18" fill="#D80621" />
          <polygon points="12,6 13.5,10 17,9.5 14.5,12.5 15.5,16 12,14.2 8.5,16 9.5,12.5 7,9.5 10.5,10" fill="#D80621" />
        </>
      );
    case "FR":
      return (
        <>
          <rect width="8" height="24" x="0" fill="#002395" />
          <rect width="8" height="24" x="8" fill="#FFFFFF" />
          <rect width="8" height="24" x="16" fill="#ED2939" />
        </>
      );
    case "DE":
      return (
        <>
          <rect width="24" height="8" y="0" fill="#111111" />
          <rect width="24" height="8" y="8" fill="#DD0000" />
          <rect width="24" height="8" y="16" fill="#FFCE00" />
        </>
      );
    case "ID":
      return (
        <>
          <rect width="24" height="12" y="0" fill="#CE1126" />
          <rect width="24" height="12" y="12" fill="#FFFFFF" />
        </>
      );
    case "JP":
      return (
        <>
          <rect width="24" height="24" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="5.5" fill="#BC002D" />
        </>
      );
    case "MV":
      return (
        <>
          <rect width="24" height="24" fill="#D21034" />
          <rect x="4" y="4" width="16" height="16" fill="#007E3A" />
          <circle cx="13" cy="12" r="4" fill="#FFFFFF" />
          <circle cx="14.5" cy="12" r="3.6" fill="#007E3A" />
        </>
      );
    case "PT":
      return (
        <>
          <rect width="9.5" height="24" x="0" fill="#006600" />
          <rect width="14.5" height="24" x="9.5" fill="#FF0000" />
          <circle cx="9.5" cy="12" r="3.5" fill="#FFCC00" />
        </>
      );
    case "ZA":
      return (
        <>
          <rect width="24" height="8" y="0" fill="#E03C31" />
          <rect width="24" height="8" y="8" fill="#007749" />
          <rect width="24" height="8" y="16" fill="#001489" />
          <polygon points="0,4 9,12 0,20" fill="#111111" stroke="#FFB81C" strokeWidth="1.5" />
        </>
      );
    case "ES":
      return (
        <>
          <rect width="24" height="6" y="0" fill="#AA151B" />
          <rect width="24" height="12" y="6" fill="#F1BF00" />
          <rect width="24" height="6" y="18" fill="#AA151B" />
          <circle cx="8" cy="12" r="2.2" fill="#AA151B" />
        </>
      );
    case "LK":
      return (
        <>
          <rect width="24" height="24" fill="#FFBE29" />
          <rect x="2" y="2" width="4" height="20" fill="#00534E" />
          <rect x="6" y="2" width="4" height="20" fill="#EB7400" />
          <rect x="11" y="2" width="11" height="20" fill="#8D153A" />
        </>
      );
    case "AE":
      return (
        <>
          <rect width="6" height="24" x="0" fill="#FF0000" />
          <rect width="18" height="8" x="6" y="0" fill="#00732F" />
          <rect width="18" height="8" x="6" y="8" fill="#FFFFFF" />
          <rect width="18" height="8" x="6" y="16" fill="#000000" />
        </>
      );
    default:
      return <rect width="24" height="24" fill="#0452A5" />;
  }
}
