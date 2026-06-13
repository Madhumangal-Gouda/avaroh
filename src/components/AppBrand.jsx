import { APP_NAME, APP_NAME_DEVANAGARI, APP_TAGLINE, LOGO_PATH } from "@/lib/brand.js";

/**
 * @param {{ compact?: boolean, showTagline?: boolean, className?: string }} props
 */
export default function AppBrand({ compact = false, showTagline = true, className = "" }) {
  const size = compact ? 40 : 56;

  return (
    <div className={`app-brand${compact ? " app-brand-compact" : ""} ${className}`.trim()}>
      <img
        src={LOGO_PATH}
        alt=""
        className="app-brand-logo"
        width={size}
        height={size}
        aria-hidden="true"
      />
      <div className="app-brand-text">
        <p className="app-brand-name">
          {APP_NAME}
          <span className="app-brand-devanagari" lang="hi">
            {APP_NAME_DEVANAGARI}
          </span>
        </p>
        {showTagline && <p className="app-brand-tagline">{APP_TAGLINE}</p>}
      </div>
    </div>
  );
}
