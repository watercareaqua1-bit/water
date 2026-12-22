import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '404 — Technical Issue',
  robots: 'noindex, nofollow',
};

export const viewport: Viewport = {
  themeColor: '#f1f5f9',
};

const SNOWFLAKES = [
  { left: '4%', size: 6, duration: '11s', delay: '-2s', drift: '22px', opacity: 0.55, blur: '1px' },
  { left: '9%', size: 11, duration: '15s', delay: '-8s', drift: '-34px', opacity: 0.85, blur: '0px' },
  { left: '15%', size: 5, duration: '10s', delay: '-5s', drift: '18px', opacity: 0.45, blur: '1.5px' },
  { left: '21%', size: 14, duration: '17s', delay: '-11s', drift: '40px', opacity: 0.9, blur: '0px' },
  { left: '27%', size: 7, duration: '12s', delay: '-4s', drift: '-26px', opacity: 0.65, blur: '0.5px' },
  { left: '33%', size: 10, duration: '14s', delay: '-9s', drift: '28px', opacity: 0.8, blur: '0px' },
  { left: '39%', size: 5, duration: '9.5s', delay: '-1s', drift: '-16px', opacity: 0.5, blur: '1px' },
  { left: '45%', size: 13, duration: '16s', delay: '-13s', drift: '-38px', opacity: 0.88, blur: '0px' },
  { left: '51%', size: 6, duration: '11.5s', delay: '-6s', drift: '24px', opacity: 0.6, blur: '1px' },
  { left: '57%', size: 12, duration: '15.5s', delay: '-10s', drift: '35px', opacity: 0.85, blur: '0px' },
  { left: '63%', size: 8, duration: '13s', delay: '-3s', drift: '-30px', opacity: 0.7, blur: '0.5px' },
  { left: '69%', size: 5, duration: '10.5s', delay: '-7s', drift: '20px', opacity: 0.5, blur: '1.5px' },
  { left: '75%', size: 14, duration: '18s', delay: '-14s', drift: '-42px', opacity: 0.92, blur: '0px' },
  { left: '81%', size: 7, duration: '12.5s', delay: '-5s', drift: '26px', opacity: 0.65, blur: '0.5px' },
  { left: '87%', size: 11, duration: '14.5s', delay: '-9s', drift: '-32px', opacity: 0.82, blur: '0px' },
  { left: '93%', size: 6, duration: '11s', delay: '-12s', drift: '19px', opacity: 0.58, blur: '1px' },
  { left: '97%', size: 9, duration: '13.5s', delay: '-4s', drift: '-24px', opacity: 0.75, blur: '0px' },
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
          background:
            'linear-gradient(180deg, #f8fafc 0%, #eef5fb 55%, #e2edf8 100%)',
          color: '#0f172a',
          textAlign: 'center',
          padding: '24px',
        }}
      >
        <style>{`
          @keyframes snowFallPremium {
            0% {
              transform: translate3d(0, -10vh, 0) scale(0.95);
            }
            50% {
              transform: translate3d(var(--drift), 50vh, 0) scale(1.05);
            }
            100% {
              transform: translate3d(calc(var(--drift) * -0.4), 110vh, 0) scale(0.95);
            }
          }

          .snow-flake {
            position: fixed;
            top: -24px;
            border-radius: 9999px;
            pointer-events: none;
            background: radial-gradient(circle at 30% 30%, #ffffff 0%, #e0f2fe 70%, rgba(186, 230, 253, 0.4) 100%);
            box-shadow: 0 0 10px rgba(148, 163, 184, 0.45);
            animation-name: snowFallPremium;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
            z-index: 0;
          }
        `}</style>

        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="snow-flake"
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                filter: `blur(${flake.blur})`,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                '--drift': flake.drift,
              } as React.CSSProperties
            }
          />
        ))}

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '460px',
            width: '100%',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(10px)',
            padding: '40px 32px',
            borderRadius: '16px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)',
            border: '1px solid rgba(226, 232, 240, 0.9)',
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
