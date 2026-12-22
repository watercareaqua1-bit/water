import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '404 — Technical Issue',
  robots: 'noindex, nofollow',
};

export const viewport: Viewport = {
  themeColor: '#0f172a',
};

const STARS = [
  { top: '8%', left: '12%', size: 18, delay: '0s', duration: '2.6s' },
  { top: '16%', left: '78%', size: 22, delay: '0.8s', duration: '3.2s' },
  { top: '28%', left: '24%', size: 14, delay: '1.4s', duration: '2.8s' },
  { top: '36%', left: '88%', size: 16, delay: '0.4s', duration: '3.5s' },
  { top: '54%', left: '9%', size: 20, delay: '1.9s', duration: '3.1s' },
  { top: '66%', left: '82%', size: 24, delay: '1.1s', duration: '2.9s' },
  { top: '78%', left: '18%', size: 16, delay: '0.6s', duration: '3.4s' },
  { top: '84%', left: '68%', size: 18, delay: '2.2s', duration: '2.7s' },
  { top: '12%', left: '48%', size: 15, delay: '1.6s', duration: '3.3s' },
  { top: '90%', left: '44%', size: 20, delay: '0.3s', duration: '3.6s' },
];

export default function RootLayout() {
  return (
    <html lang="en">
      <body
        style={{
          position: 'relative',
          overflow: 'hidden',
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          background: 'radial-gradient(circle at top, #1e293b 0%, #0f172a 70%)',
          color: '#0f172a',
          textAlign: 'center',
          padding: '24px',
        }}
      >
        <style>{`
          @keyframes xmasStarTwinkle {
            0%, 100% {
              opacity: 0.2;
              transform: scale(0.75) rotate(0deg);
            }
            50% {
              opacity: 1;
              transform: scale(1.25) rotate(18deg);
            }
          }
          .xmas-star {
            position: fixed;
            pointer-events: none;
            color: #fde68a;
            text-shadow: 0 0 10px rgba(253, 224, 71, 0.85);
            animation-name: xmasStarTwinkle;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
            z-index: 0;
          }
        `}</style>

        {STARS.map((star, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="xmas-star"
            style={{
              top: star.top,
              left: star.left,
              fontSize: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            ✦
          </span>
        ))}

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '460px',
            backgroundColor: '#ffffff',
            padding: '40px 32px',
            borderRadius: '12px',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.28)',
            border: '1px solid #e2e8f0',
          }}
        >
          <p
            style={{
              fontSize: '3.5rem',
              fontWeight: 700,
              margin: '0 0 8px 0',
              color: '#dc2626',
              lineHeight: 1,
            }}
          >
            404
          </p>
          <h1
            style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              margin: '0 0 12px 0',
            }}
          >
            Technical Issue
          </h1>
          <p
            style={{
              fontSize: '0.95rem',
              color: '#475569',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            This website is temporarily unavailable due to a technical issue.
            Please check back later.
          </p>
        </div>
      </body>
    </html>
  );
}
