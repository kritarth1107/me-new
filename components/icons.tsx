import React from "react";

export const Icons = {
  github: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  linkedin: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  x: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  ),
  medium: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  ),
  rust: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  ),
  typescript: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M13.5 11.2H10v1.6h1.3V19h1.9v-6.2h1.3v-1.6h-1zm2.2 4.6c.4.8 1.2 1.3 2.3 1.3.9 0 1.4-.4 1.4-.9 0-.6-.5-.9-1.5-1.2l-.7-.2c-1.4-.4-2.2-1.1-2.2-2.3 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.2.5 2.7 1.4l-1.4.8c-.3-.5-.7-.7-1.3-.7-.6 0-1 .3-1 .8s.3.7 1.3 1l.7.2c1.6.5 2.4 1.1 2.4 2.4 0 1.6-1.2 2.5-3.1 2.5-1.7 0-2.9-.7-3.4-1.8l1-.9z"
        fill="#fff"
      />
    </svg>
  ),
  go: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10" fill="#00ADD8" />
      <text x="12" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff" fontFamily="sans-serif">
        Go
      </text>
    </svg>
  ),
  solidity: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2L6.5 11.2 12 14.5l5.5-3.3L12 2zm0 14.2L6.5 12.9 12 22l5.5-9.1-5.5 3.3z" />
    </svg>
  ),
  python: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 10c0 4 2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-2 1.2a.7.7 0 110 1.4.7.7 0 010-1.4z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14c0-4-2.2-3.9-2.2-3.9h-1.3V12s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.7S8 22 12.1 22zm2-1.2a.7.7 0 110-1.4.7.7 0 010 1.4z"
        fill="#FFD43B"
      />
    </svg>
  ),
  kotlin: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <polygon points="3,3 21,3 12,12 21,21 3,21" fill="#7F52FF" />
    </svg>
  ),
  react: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#087EA4" strokeWidth="1.5" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2" fill="#087EA4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  nextjs: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10" className="fill-foreground" />
      <path
        d="M9 16V8l7.4 9.5A8.9 8.9 0 0112 21c-1.1 0-2.1-.2-3-.5V16zm5.5-8H16v6l-1.5-2V8z"
        className="fill-background"
      />
    </svg>
  ),
  nodejs: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" fill="#339933" />
      <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff" fontFamily="sans-serif">
        JS
      </text>
    </svg>
  ),
  postgres: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.8" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
      <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
    </svg>
  ),
  docker: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="#2496ED" aria-hidden="true" {...props}>
      <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm6-3h2v2h-2V4zm-3 0h2v2h-2V4zm9.5 6.2c-.5-.3-1.4-.4-2.1-.2-.2-1.1-.9-1.9-1-2l-.3-.3-.2.4c-.4.7-.5 1.8-.1 2.6-.5.3-1.2.4-1.7.4H2.3l-.1.6c-.2 1.7.3 3.4 1.3 4.7 1.1 1.3 2.7 2 4.8 2 4.5 0 7.9-2.1 9.5-5.9.7 0 2.1 0 2.8-1.4.1-.2.3-.7.4-.9l-.5-.3z" />
    </svg>
  ),
  kubernetes: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#326CE5" strokeWidth="1.8" aria-hidden="true" {...props}>
      <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5v4M12 15v4M6 8.5l3.5 2M14.5 13.5l3.5 2M18 8.5l-3.5 2M9.5 13.5L6 15.5" />
    </svg>
  ),
  zk: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="1.9" aria-hidden="true" {...props}>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 018 0v3" />
      <circle cx="12" cy="15.5" r="1.4" fill="#8B5CF6" />
    </svg>
  ),
  ai: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.8" aria-hidden="true" {...props}>
      <path d="M12 3l1.9 4.7L19 9.5l-5.1 1.8L12 16l-1.9-4.7L5 9.5l5.1-1.8L12 3z" />
      <path d="M18 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
    </svg>
  ),
};
