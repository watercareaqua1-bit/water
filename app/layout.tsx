import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '404 — Service Unavailable',
  robots: 'noindex, nofollow',
};

export const viewport: Viewport = {
  themeColor: '#0f172a',
};

export default function RootLayout() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          backgroundColor: '#f8fafc',
          color: '#0f172a',
          textAlign: 'center',
          padding: '24px',
        }}
      >
        <div
          style={{
            maxWidth: '460px',
            backgroundColor: '#ffffff',
            padding: '40px 32px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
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
            Server Issue — Service Suspended
          </h1>
          <p
            style={{
              fontSize: '0.95rem',
              color: '#475569',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            This website is temporarily unavailable due to a pending payment
            issue. Please contact the administrator or developer to restore
            service.
          </p>
        </div>
      </body>
    </html>
  );
}
