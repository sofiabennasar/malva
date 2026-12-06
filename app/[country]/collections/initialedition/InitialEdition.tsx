'use client';

import { useState, useEffect } from "react";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import ProductModal from "@/app/components/ProductModal";
import { useIsMobile } from "@/app/components/useIsMobile";
import { catalogue, localizeProduct, type Product } from "@/lib/catalogue";
import { markets } from "@/lib/markets";
import { useCountry, useDictionary } from "@/app/components/useDictionary";

const imgFill: React.CSSProperties = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' };


export default function InitialEdition() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const isMobile = useIsMobile();
  const country = useCountry();
  const t = useDictionary();
  const products = catalogue.map((p) => localizeProduct(p, markets[country].language));

  useEffect(() => {
    const images = document.querySelectorAll('[data-scroll-animate]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    images.forEach((img) => observer.observe(img));
    return () => observer.disconnect();
  }, []);
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      <style>{`
        @keyframes scrollSlideUp {
          from {
            opacity: 0;
            transform: translateY(200px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        [data-scroll-animate] {
          opacity: 0;
          transform: translateY(200px);
        }
        [data-scroll-animate].animate-in {
          animation: scrollSlideUp 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          animation-delay: var(--delay, 0s);
        }
        .product-item {
          position: relative;
        }
        .product-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(28, 26, 23, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .product-item:hover .product-hover-overlay {
          opacity: 1;
        }
        .product-hover-text {
          font-family: 'Archivo';
          font-size: 18px;
          font-weight: 400;
          color: #ffffff;
          text-align: center;
          letter-spacing: 0.02em;
        }
      `}</style>
      <SiteHeader />

      {/* ── Intro Section ──────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: isMobile ? '20px 16px' : '60px 60px', marginTop: isMobile ? 100 : 50 }}>
        <div style={{ marginLeft: isMobile ? 0 : '33.33%', maxWidth: '100%', paddingRight: isMobile ? 0 : 0, textAlign: isMobile ? 'center' : 'left' }}>
          <h1 style={{ fontFamily: 'var(--font-dm-sans)', fontSize: isMobile ? 32 : 40, fontWeight: 300, color: 'var(--ink)', lineHeight: 1.2, margin: '0 0 16px 0', letterSpacing: '0.02em' }}>
            {t.initialEdition.title}
          </h1>
          <p style={{ fontFamily: 'var(--font-archivo)', fontSize: isMobile ? 14 : 15, lineHeight: 1.85, color: 'var(--ink)', margin: 0 }}>
            {t.initialEdition.intro}
          </p>
        </div>
      </section>

      {/* ── Collections Grid ──────────────────────────────────────── */}
      <section style={{ background: '#ffffff', padding: isMobile ? '20px 16px' : '40px 60px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          {/* Row 1 */}
          <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[0])}>
              <img src="/c-1-1.jpg" alt="Collection 1-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[0].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ width: 20 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[1])}>
              <img src="/c-1-2.jpg" alt="Collection 1-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[1].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ flex: 1 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 485, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[2])}>
              <img src="/c-1-3.jpg" alt="Collection 1-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[2].name}</div>
              </div>
            </div>
          </div>

          {/* Row 2 - 3 equal items */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[3])}>
              <img src="/c-2-1.jpg" alt="Collection 2-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[3].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[4])}>
              <img src="/c-2-2.jpg" alt="Collection 2-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[4].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[5])}>
              <img src="/c-2-3.jpg" alt="Collection 2-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[5].name}</div>
              </div>
            </div>
          </div>

          {/* Row 3 - 2 equal items */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 595, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1.4', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[6])}>
              <img src="/c-3-1.jpg" alt="Collection 3-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[6].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 595, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1.4', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[7])}>
              <img src="/c-3-2.jpg" alt="Collection 3-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[7].name}</div>
              </div>
            </div>
          </div>

          {/* Row 4 - 3 equal items */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[8])}>
              <img src="/c-4-1.jpg" alt="Collection 4-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[8].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[9])}>
              <img src="/c-4-2.jpg" alt="Collection 4-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[9].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 330, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[10])}>
              <img src="/c-4-3.jpg" alt="Collection 4-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[10].name}</div>
              </div>
            </div>
          </div>

          {/* Row 5 - Asymmetric layout */}
          <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 501, height: isMobile ? 'auto' : 612, overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[11])}>
              <img src="/c-5-1.jpg" alt="Collection 5-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[11].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ flex: 1 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 612, overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[12])}>
              <img src="/c-5-2.jpg" alt="Collection 5-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[12].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ width: 37 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 612, overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[13])}>
              <img src="/c-5-3.jpg" alt="Collection 5-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[13].name}</div>
              </div>
            </div>
          </div>

          {/* Row 6 - 3 equal items */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 498, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[14])}>
              <img src="/c-6-1.jpg" alt="Collection 6-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[14].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 498, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[15])}>
              <img src="/c-6-2.jpg" alt="Collection 6-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[15].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 498, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[16])}>
              <img src="/c-6-3.jpg" alt="Collection 6-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[16].name}</div>
              </div>
            </div>
          </div>

          {/* Row 7 - Asymmetric layout */}
          <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[17])}>
              <img src="/c-7-1.jpg" alt="Collection 7-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[17].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ width: 20 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[18])}>
              <img src="/c-7-2.jpg" alt="Collection 7-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[18].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ flex: 1 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 520, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[19])}>
              <img src="/c-7-3.jpg" alt="Collection 7-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[19].name}</div>
              </div>
            </div>
          </div>

          {/* Row 8 - 2 items */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 298, height: isMobile ? 'auto' : 447, aspectRatio: '2/3', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[20])}>
              <img src="/c-8-1.jpg" alt="Collection 8-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[20].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 298, height: isMobile ? 'auto' : 447, aspectRatio: '2/3', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[21])}>
              <img src="/c-8-2.jpg" alt="Collection 8-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[21].name}</div>
              </div>
            </div>
          </div>

          {/* Row 9 - 3 equal items */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[22])}>
              <img src="/c-9-1.jpg" alt="Collection 9-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[22].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[23])}>
              <img src="/c-9-2.jpg" alt="Collection 9-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[23].name}</div>
              </div>
            </div>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 328, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.2s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[24])}>
              <img src="/c-9-3.jpg" alt="Collection 9-3" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[24].name}</div>
              </div>
            </div>
          </div>

          {/* Row 10 - Asymmetric layout */}
          <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: isMobile ? 20 : 40, flexWrap: isMobile ? 'wrap' : 'nowrap', gap: isMobile ? 12 : 20 }}>
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 311, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[25])}>
              <img src="/c-10-1.jpg" alt="Collection 10-1" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[25].name}</div>
              </div>
            </div>
            {!isMobile && <div style={{ width: 329 }} />}
            <div className="product-item" data-scroll-animate style={{ width: isMobile ? '100%' : 591, height: isMobile ? 'auto' : 428, aspectRatio: isMobile ? undefined : '1', overflow: 'hidden', flexShrink: 0, background: '#ddd', cursor: 'pointer', '--delay': '0.1s' } as React.CSSProperties} onClick={() => setSelectedProduct(products[26])}>
              <img src="/c-10-2.jpg" alt="Collection 10-2" style={imgFill} />
              <div className="product-hover-overlay">
                <div className="product-hover-text">{products[26].name}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Product Modal ──────────────────────────────────────── */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} isMobile={isMobile} onClose={() => setSelectedProduct(null)} />
      )}

      <SiteFooter />
    </div>
  );
}
