'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { Product } from "@/lib/catalogue";
import { useDictionary } from "./useDictionary";

// Product details shown over a collection page. Closes on the ✕ button,
// a click outside, or Escape. Products with several photos show thumbnails
// under the main photo.
export default function ProductModal({ product, isMobile, onClose }: { product: Product; isMobile: boolean; onClose: () => void }) {
  const { country } = useParams<{ country: string }>();
  const t = useDictionary();
  const photos = product.gallery ?? [product.image];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }} onClick={onClose}>
      <div style={{ background: '#ffffff', width: '90%', height: '90%', maxWidth: 1400, overflow: 'auto', position: 'relative', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>

        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: isMobile ? 20 : 30,
            right: isMobile ? 20 : 30,
            background: 'none',
            border: 'none',
            fontSize: isMobile ? 24 : 32,
            cursor: 'pointer',
            color: '#000',
            width: 40,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2001,
          }}
          aria-label={t.product.close}
        >
          ✕
        </button>

        {/* Modal Content */}
        <div style={{ display: 'flex', gap: isMobile ? 24 : 40, padding: isMobile ? '40px 20px' : '60px', height: '100%', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : undefined, textAlign: isMobile ? 'center' : 'left' }}>

          {/* Left Column - Product Info */}
          <div style={{ flex: isMobile ? undefined : 0.9, display: 'flex', flexDirection: 'column', gap: 24, justifyContent: isMobile ? 'flex-start' : 'space-between', minWidth: 0 }}>
            <div>
              <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: isMobile ? 28 : 38, fontWeight: 400, color: 'var(--ink)', margin: 0, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {product.name}
              </h2>

              {isMobile && (
                <div style={{ margin: '80px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', maxHeight: 300 }}>
                    <img src={photos[active]} alt={product.name} style={{ maxWidth: '100%', maxHeight: 300, objectFit: 'contain' }} />
                  </div>
                  <Thumbnails photos={photos} active={active} onSelect={setActive} name={product.name} />
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 40 : 24, marginTop: isMobile ? 80 : 32 }}>
                <div>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: isMobile ? '0' : '24px 0 0 0', cursor: 'pointer', textDecoration: 'underline', textTransform: 'uppercase', letterSpacing: '0.02em' }} onClick={() => window.location.href = `/${country}/contact?product=${encodeURIComponent(product.name)}`}>
                    {t.product.inquire}
                  </p>
                </div>

                <div>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: 0, letterSpacing: '0.02em' }}>{t.product.material}</p>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: '8px 0 0 0', lineHeight: 1.6 }}>{product.material}</p>
                </div>

                <div>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: 0, letterSpacing: '0.02em' }}>{t.product.size}</p>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: '8px 0 0 0', lineHeight: 1.6 }}>{product.size}</p>
                </div>

                <div>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: 0, lineHeight: 1.6 }}>{product.description}</p>
                </div>

                <div>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: 0, textTransform: 'capitalize', letterSpacing: '0.02em' }}>{t.product.madeBy} {product.madeBy}</p>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: '4px 0 0 0', lineHeight: 1.6 }}>{product.madeIn}</p>
                </div>

                {isMobile && (
                  <div>
                    <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: 0, letterSpacing: '0.02em' }}>
                      {t.product.care}
                    </p>
                    <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: '8px 0 0 0', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                      {product.care}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {!isMobile && (
            <>
              {/* Center Column - Image */}
              <div style={{ flex: 1.44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#ffffff', minWidth: 0, minHeight: 0 }}>
                <div style={{ flex: 1, minHeight: 0, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={photos[active]} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>
                <Thumbnails photos={photos} active={active} onSelect={setActive} name={product.name} />
              </div>

              {/* Right Column - Care Instructions */}
              <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', minWidth: 0, marginTop: 60 }}>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: 0, letterSpacing: '0.02em' }}>
                    {t.product.care}
                  </p>
                  <p style={{ fontFamily: 'var(--font-archivo)', fontSize: 13, fontWeight: 400, color: 'var(--ink)', margin: '8px 0 0 0', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                    {product.care}
                  </p>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

// Small photos to switch the main photo. Nothing is shown for a single photo.
function Thumbnails({ photos, active, onSelect, name }: { photos: string[]; active: number; onSelect: (i: number) => void; name: string }) {
  if (photos.length < 2) return null;
  return (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16, flexShrink: 0 }}>
      {photos.map((src, i) => (
        <button
          key={src}
          onClick={() => onSelect(i)}
          aria-label={`${name} ${i + 1}/${photos.length}`}
          aria-current={i === active}
          style={{ width: 56, height: 56, padding: 0, border: 'none', background: 'none', cursor: 'pointer', opacity: i === active ? 1 : 0.45, outline: i === active ? '1px solid var(--ink)' : 'none', outlineOffset: 2, transition: 'opacity 0.2s ease' }}
        >
          <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </button>
      ))}
    </div>
  );
}
