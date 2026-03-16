import React from "react";
import { BrandLockup } from "./BrandLockup";

/**
 * AppHeader — Branded header for IiD data apps.
 *
 * Layout: [BrandLockup | appName]  [navItems...]  [actions]
 *
 * @param {string} appName - App name shown after separator (e.g. "AI Exposure")
 * @param {React.ReactNode} nav - Navigation element (e.g. NavLink tabs)
 * @param {React.ReactNode} actions - Right-side actions (e.g. data year, GitHub link)
 * @param {string} [homeLink] - URL the brand lockup links to (e.g. "/treemap")
 */
export function AppHeader({ appName, nav, actions, homeLink }) {
  const brandContent = (
    <div style={styles.left}>
      <BrandLockup size="md" />
      {appName && (
        <>
          <div style={styles.separator} />
          <span style={styles.appName}>{appName}</span>
        </>
      )}
    </div>
  );

  return (
    <header style={styles.header}>
      {homeLink ? (
        <a href={homeLink} style={styles.homeLink}>
          {brandContent}
        </a>
      ) : (
        brandContent
      )}
      {nav && (
        <nav aria-label="Dashboard views" style={styles.nav}>
          {nav}
        </nav>
      )}
      {actions && <div style={styles.actions}>{actions}</div>}
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 clamp(0.9rem, 1.4vw, 1.25rem)",
    minHeight: "clamp(3rem, 4vw, 3.6rem)",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(18,18,26,0.8)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    zIndex: 20,
    flexShrink: 0,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(0.65rem, 1.4vw, 1rem)",
    flexShrink: 0,
  },
  homeLink: {
    textDecoration: "none",
    color: "inherit",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  separator: {
    width: "1px",
    height: "1rem",
    background: "rgba(255,255,255,0.1)",
  },
  appName: {
    fontFamily: "'Outfit', 'Segoe UI', Roboto, Arial, sans-serif",
    fontWeight: 300,
    fontSize: "clamp(1rem, 0.35vw + 0.95rem, 1.22rem)",
    color: "#94A3B8",
    letterSpacing: "0.04em",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "0.18rem",
    overflowX: "auto",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(0.5rem, 1vw, 0.75rem)",
    flexShrink: 0,
  },
};
