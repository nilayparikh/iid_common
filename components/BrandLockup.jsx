import React from "react";

/**
 * BrandLockup — Reusable LocalM™ IiD brand mark component.
 *
 * Renders: [icon] localm™ IiD
 *
 * Uses inline SVG for the icon-mark-gradient (from _brand/dist/localm/).
 * Typography: Share Tech Mono (wordmark), Outfit 600 (™), Outfit 300 (IiD).
 *
 * Sizes: "sm" (footer), "md" (header), "lg" (splash)
 */

const SIZES = {
  sm: {
    icon: 22,
    primary: "0.92rem",
    secondary: "0.88rem",
    tm: "0.55em",
    gap: "0.35rem",
    wordmarkGap: "0.25rem",
  },
  md: {
    icon: 30,
    primary: "1.25rem",
    secondary: "1.18rem",
    tm: "0.55em",
    gap: "0.45rem",
    wordmarkGap: "0.35rem",
  },
  lg: {
    icon: 44,
    primary: "1.85rem",
    secondary: "1.75rem",
    tm: "0.55em",
    gap: "0.6rem",
    wordmarkGap: "0.5rem",
  },
};

function IconMarkGradient({ size }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="lm-border" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00F5FF" />
          <stop offset="35%" stopColor="#2932FF" />
          <stop offset="70%" stopColor="#A838FF" />
          <stop offset="100%" stopColor="#FF9A44" />
        </linearGradient>
        <linearGradient id="lm-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00E1FF" />
          <stop offset="100%" stopColor="#FFB03A" />
        </linearGradient>
        <linearGradient id="lm-slash" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#A838FF" />
          <stop offset="100%" stopColor="#4FACFE" />
        </linearGradient>
        <linearGradient id="lm-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00FFB2" />
          <stop offset="100%" stopColor="#9D00FF" />
        </linearGradient>
        <filter id="lm-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle
        cx="100"
        cy="100"
        r="96"
        fill="#0B0B0F"
        stroke="url(#lm-border)"
        strokeWidth="4"
      />
      <g
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter="url(#lm-glow)"
      >
        <path d="M 65 65 L 35 100 L 65 135" stroke="url(#lm-left)" />
        <path d="M 112 63 L 82 137" stroke="url(#lm-slash)" />
        <path d="M 135 65 L 165 100 L 135 135" stroke="url(#lm-right)" />
      </g>
    </svg>
  );
}

export function BrandLockup({ size = "md", label = "LocalM\u2122 IiD" }) {
  const p = SIZES[size] || SIZES.md;

  const root = {
    display: "inline-flex",
    alignItems: "center",
    gap: p.gap,
    textDecoration: "none",
    flexShrink: 0,
  };

  const wordmark = {
    display: "inline-flex",
    alignItems: "baseline",
    gap: p.wordmarkGap,
    lineHeight: 1,
    whiteSpace: "nowrap",
  };

  const primaryStyle = {
    fontFamily: "'Share Tech Mono', Consolas, 'Courier New', monospace",
    fontWeight: 700,
    fontSize: p.primary,
    color: "#FFFFFF",
    letterSpacing: "0.01em",
    textTransform: "lowercase",
  };

  const tmStyle = {
    fontFamily: "'Outfit', 'Segoe UI', Roboto, Arial, sans-serif",
    fontWeight: 600,
    fontSize: p.tm,
    color: "#626bff",
    verticalAlign: "super",
    marginLeft: "0.02em",
    lineHeight: 1,
  };

  const secondaryStyle = {
    fontFamily: "'Outfit', 'Segoe UI', Roboto, Arial, sans-serif",
    fontWeight: 300,
    fontSize: p.secondary,
    color: "#94A3B8",
    letterSpacing: "0.04em",
  };

  return (
    <span style={root} aria-label={label}>
      <IconMarkGradient size={p.icon} />
      <span style={wordmark}>
        <span style={primaryStyle}>
          localm<span style={tmStyle}>{"\u2122"}</span>
        </span>
        <span style={secondaryStyle}>IiD</span>
      </span>
    </span>
  );
}
