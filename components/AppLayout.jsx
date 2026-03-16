import React from "react";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";

/**
 * AppLayout — Full-page shell for IiD data apps.
 *
 * Renders a fixed viewport layout: header + main + footer.
 *
 * @param {string} appName - App title after separator
 * @param {React.ReactNode} nav - Header navigation
 * @param {React.ReactNode} headerActions - Header right-side content
 * @param {object} footerProps - Props forwarded to AppFooter
 * @param {React.ReactNode} children - Main content
 */
export function AppLayout({
  appName,
  nav,
  headerActions,
  footerProps = {},
  homeLink,
  children,
}) {
  return (
    <div
      style={{
        minHeight: "100dvh",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#0B0B0F",
      }}
    >
      <AppHeader
        appName={appName}
        nav={nav}
        actions={headerActions}
        homeLink={homeLink}
      />
      <main style={{ flex: 1, overflow: "hidden" }}>{children}</main>
      <AppFooter {...footerProps} />
    </div>
  );
}
