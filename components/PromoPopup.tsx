'use client';

import { useEffect, useState } from 'react';

/* ─────────────────────────────────────────────────────
   PromoPopup — Dr. Aquagrand Showcase Edition
   • Showcases the premium brand banner directly
   • Click tags and buttons route straight to the WhatsApp channel
   ───────────────────────────────────────────────────── */

const STORAGE_KEY = 'aquagrand_products_popup_closed';

export default function PromoPopup() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const already = sessionStorage.getItem(STORAGE_KEY);
    if (!already) {
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, '1');
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [visible]);

  if (!mounted || !visible) return null;

  const globalWaUrl = "https://wa.me/919938884401?text=Hi%2C+I+want+to+explore+your+Dr.+Aquagrand+water+purification+solutions.";

  return (
    <>
      {/* ── Backdrop Overlays ── */}
      <div
        onClick={close}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(6, 46, 72, 0.82)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          animation: 'popupFadeIn 0.3s ease-out',
        }}
      >
        {/* ── Card Container ── */}
        <div
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Dr. Aquagrand Showcase"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 540,
            background: '#ffffff',
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 30px 70px rgba(0,0,0,0.4)',
            animation: 'popupSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Header Banner */}
          <div style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            padding: '24px 24px 20px',
            textAlign: 'center',
            color: '#fff'
          }}>
            <span style={{
              background: '#ffffff',
              color: '#0284c7',
              fontSize: '11px',
              fontWeight: 800,
              textTransform: 'uppercase',
              padding: '4px 12px',
              borderRadius: '20px',
              letterSpacing: '1px',
              display: 'inline-block',
              marginBottom: '10px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
            }}>
              ✨ Premium Solutions
            </span>
            <h3 style={{ fontSize: '22px', fontWeight: 700, margin: 0, letterSpacing: '-0.3px' }}>
              Dr. Aquagrand Water Solutions
            </h3>
            <p style={{ fontSize: '13px', color: '#e0f2fe', margin: '6px 0 0', opacity: 0.95 }}>
              Pure Water • Healthy Life. Discover Advanced Commercial & Domestic Plants.
            </p>
          </div>

          {/* Interactive Core Image Block */}
          <div style={{ background: '#f8fafc', padding: '16px' }}>
            <a
              href={globalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              style={{
                display: 'block',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
                transition: 'all 0.25s ease',
                background: '#ffffff'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0284c7';
                e.currentTarget.style.transform = 'scale(1.01)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/Dr_Aquagrand.png"
                alt="Dr. Aquagrand Water Solutions Banner"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'cover'
                }}
              />
            </a>
          </div>

          {/* Bottom Callout Global CTA */}
          <div style={{ padding: '16px 20px', borderTop: '1px solid #e2e8f0', textAlign: 'center', background: '#ffffff' }}>
            <a
              href={globalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              style={{
                display: 'block',
                background: '#25D366',
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '15px',
                padding: '13px 24px',
                borderRadius: '50px',
                boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)',
                transition: 'opacity 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              💬 Chat With Water Experts
            </a>
          </div>

          {/* ── Close Button ── */}
          <button
            onClick={close}
            aria-label="Close modal preview window"
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#ffffff',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s',
              zIndex: 2,
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
          >
            ✕
          </button>
        </div>
      </div>

      <style>{`
        @keyframes popupFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes popupSlideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}