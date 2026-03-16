import React from "react";
import { BrandLockup } from "./BrandLockup";

/**
 * AppFooter — 2-row footer matching the LocalM™ brand system.
 *
 * Top row: [copyright + links] [brand lockup (larger)] [social icons]
 * Bottom row: [license] [data credit] [last updated data] [last updated web]
 *
 * @param {string} siteName - Copyright holder name (default: "LocalM™")
 * @param {Array<{label:string, href:string, external?:boolean}>} links - Footer nav links
 * @param {string} [githubUrl] - GitHub profile/repo URL
 * @param {string} [twitterUrl] - X/Twitter URL
 * @param {string} [linkedinUrl] - LinkedIn URL
 * @param {string} [license] - License label (e.g. "CC BY-NC-ND 4.0")
 * @param {string} [licenseUrl] - License URL
 * @param {string} [dataCredit] - Data source credit text
 * @param {string} [dataCreditUrl] - Data source URL
 * @param {string} [lastUpdatedData] - Last data update date string
 * @param {string} [lastUpdatedWeb] - Last web update date/time string (HH:MM)
 * @param {React.ReactNode} [extra] - Additional content before the grid
 */
export function AppFooter({
  siteName = "LocalM\u2122",
  links = [],
  githubUrl,
  twitterUrl,
  linkedinUrl,
  license,
  licenseUrl,
  dataCredit,
  dataCreditUrl,
  lastUpdatedData,
  lastUpdatedWeb,
  extra,
}) {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      {extra}
      <div style={styles.grid}>
        {/* Left: copyright + links */}
        <div style={styles.left}>
          <span style={styles.copyright}>
            © {year} {siteName}. All rights reserved.
          </span>
          {links.length > 0 && (
            <nav aria-label="Footer navigation">
              <ul style={styles.links}>
                {links.map((link) => (
                  <li key={link.href} style={{ listStyle: "none" }}>
                    <a
                      href={link.href}
                      style={styles.link}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* Center: brand lockup — row span 2 */}
        <div style={styles.center}>
          <BrandLockup size="md" />
        </div>

        {/* Right top: social icons */}
        <div style={styles.rightTop}>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialBtn}
              aria-label="GitHub"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          )}
          {twitterUrl && (
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialBtn}
              aria-label="X / Twitter"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialBtn}
              aria-label="LinkedIn"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          )}
        </div>

        {/* Right bottom: credit info */}
        {(license || dataCredit || lastUpdatedData || lastUpdatedWeb) && (
          <div style={styles.rightBottom}>
            {license && (
              <span style={styles.licenseItem}>
                {licenseUrl ? (
                  <a
                    href={licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.licenseLink}
                  >
                    {license}
                  </a>
                ) : (
                  license
                )}
              </span>
            )}
            {dataCredit && (
              <span style={styles.creditItem}>
                Data:{" "}
                {dataCreditUrl ? (
                  <a
                    href={dataCreditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.creditLink}
                  >
                    {dataCredit}
                  </a>
                ) : (
                  dataCredit
                )}
              </span>
            )}
            {lastUpdatedData && (
              <span style={styles.creditItem}>
                Data updated: {lastUpdatedData}
              </span>
            )}
            {lastUpdatedWeb && (
              <span style={styles.creditItem}>
                Site updated: {lastUpdatedWeb}
              </span>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderTop: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(18,18,26,0.6)",
    flexShrink: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)",
    gridTemplateRows: "auto auto",
    alignItems: "center",
    gap: "0.35rem clamp(0.75rem, 1.5vw, 1rem)",
    padding: "0.75rem clamp(0.9rem, 1.8vw, 1.25rem)",
  },
  left: {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
    gridColumn: 1,
    gridRow: "1 / 3",
    minWidth: 0,
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gridColumn: 2,
    gridRow: "1 / 3",
  },
  rightTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "0.35rem",
    gridColumn: 3,
    gridRow: 1,
  },
  rightBottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "0.7rem 1rem",
    gridColumn: 3,
    gridRow: 2,
    flexWrap: "wrap",
  },
  copyright: {
    fontSize: "clamp(0.68rem, 0.15vw + 0.64rem, 0.78rem)",
    color: "#64748B",
    whiteSpace: "nowrap",
  },
  links: {
    display: "flex",
    gap: "0.9rem",
    alignItems: "center",
    margin: 0,
    padding: 0,
    flexWrap: "wrap",
  },
  link: {
    fontSize: "clamp(0.68rem, 0.15vw + 0.64rem, 0.78rem)",
    color: "#64748B",
    textDecoration: "none",
  },
  socialBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "2rem",
    height: "2rem",
    borderRadius: "0.45rem",
    color: "#64748B",
    textDecoration: "none",
  },
  creditItem: {
    fontSize: "clamp(0.62rem, 0.14vw + 0.58rem, 0.72rem)",
    color: "#475569",
    whiteSpace: "nowrap",
  },
  licenseItem: {
    display: "inline-flex",
    alignItems: "center",
    whiteSpace: "nowrap",
  },
  creditLink: {
    color: "#64748B",
    textDecoration: "none",
  },
  licenseLink: {
    display: "inline-flex",
    alignItems: "center",
    padding: "0.28rem 0.6rem",
    borderRadius: "999px",
    fontSize: "clamp(0.66rem, 0.16vw + 0.62rem, 0.76rem)",
    fontWeight: 700,
    letterSpacing: "0.04em",
    color: "#0B0B0F",
    background:
      "linear-gradient(135deg, #00F5FF 0%, #2932FF 55%, #A838FF 100%)",
    textDecoration: "none",
    boxShadow: "0 0 18px rgba(41,50,255,0.28)",
  },
};
