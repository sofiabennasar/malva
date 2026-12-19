'use client';

import { useState } from "react";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import ProductModal from "@/app/components/ProductModal";
import { useIsMobile } from "@/app/components/useIsMobile";
import type { Product } from "@/lib/catalogue";

// A collection's products in a simple grid, in the style of Initial Edition:
// the name shows on hover and a click opens the product pop-up.
export default function CollectionGrid({ title, intro, products, tileAspect = '330 / 428' }: { title: string; intro?: string; products: Product[]; tileAspect?: string }) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const isMobile = useIsMobile();

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      <style>{`
        .product-item { position: relative; }
        .product-hover-overlay {
          position: absolute; inset: 0;
          background: rgba(28, 26, 23, 0.7);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.3s ease;
        }
        .product-item:hover .product-hover-overlay { opacity: 1; }
        .product-hover-text {
          font-family: 'Archivo'; font-size: 18px; font-weight: 400;
          color: #ffffff; text-align: center; letter-spacing: 0.02em;
        }
      `}</style>

      <SiteHeader />

      <section style={{ background: '#ffffff', padding: isMobile ? '20px 16px' : '60px 60px', marginTop: isMobile ? 100 : 50 }}>
        <div style={{ margin: '0 auto', textAlign: isMobile ? 'center' : 'left' }}>
          <h1 style={{ fontFamily: 'var(--font-dm-sans)', fontSize: isMobile ? 32 : 40, fontWeight: 300, color: 'var(--ink)', lineHeight: 1.2, margin: 0, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
            {title}
          </h1>
          {/* Intro: on desktop as wide as the first two columns of the grid. */}
          {intro && (
            <div style={{ maxWidth: isMobile ? 640 : 'calc((100% - 40px) * 2 / 3 + 20px)', margin: isMobile ? '16px auto 0' : '24px 0 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {intro.split('\n\n').map((para) => (
                <p key={para} style={{ fontFamily: 'var(--font-archivo)', fontSize: isMobile ? 14 : 15, lineHeight: 1.85, color: 'var(--ink)', margin: 0 }}>
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      <section style={{ background: '#ffffff', padding: isMobile ? '20px 16px' : '40px 60px' }}>
        {/* Three products per row on desktop, one on phones. */}
        <div style={{ margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? 12 : 20 }}>
          {products.map((p) => (
            <div
              key={p.id}
              className="product-item"
              style={{ aspectRatio: tileAspect, overflow: 'hidden', background: '#ddd', cursor: 'pointer' }}
              onClick={() => setSelectedProduct(p)}
            >
              <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{p.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedProduct && (
        <ProductModal product={selectedProduct} isMobile={isMobile} onClose={() => setSelectedProduct(null)} />
      )}

      <SiteFooter fullWidth />
    </div>
  );
}
