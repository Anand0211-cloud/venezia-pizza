import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, SlidersHorizontal, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { specialOffersData } from '../data/menuData';
import { useLiveMenu } from '../data/liveMenuState';
import CustomizeItemModal from './CustomizeItemModal';

export default function SpecialOffers({ onAddToCart, onShowAllOffers }) {
  const { menuItems } = useLiveMenu();
  const [customizingOffer, setCustomizingOffer] = useState(null);
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(1);

  const dbDeals = (menuItems || []).filter((item) => {
    return item.category === 'deals' || item.id?.startsWith('A') || item.id?.startsWith('offer-');
  });

  const unsortedOffers =
    dbDeals.length > 0
      ? dbDeals.map((live) => {
          const isInternalId =
            !live.number ||
            String(live.number).toLowerCase().startsWith('dish-') ||
            String(live.number).toLowerCase().startsWith('offer-');
          const code = isInternalId ? 'Angebot' : live.number;
          const unitPrice =
            typeof live.price === 'number' ? live.price : live.prices?.single || 25.0;

          const imagesList =
            Array.isArray(live.images) && live.images.length > 0
              ? live.images
              : [
                  live.image_url ||
                    live.image ||
                    'https://myubzgnheofvuwyehnox.supabase.co/storage/v1/object/public/menu-dishes/site-assets/Offer1.webp'
                ];

          return {
            ...live,
            id: live.id,
            code,
            title: live.name,
            name: live.name,
            description: live.desc || live.toppings || '',
            details: live.toppings || live.desc || '',
            toppings: live.toppings || live.desc || '',
            price: unitPrice,
            prices: live.prices || { single: unitPrice },
            formattedPrice: `${unitPrice.toFixed(2).replace('.', ',')} €`,
            image: imagesList[0],
            image_url: imagesList[0],
            images: imagesList,
            badge: isInternalId ? 'Angebot' : live.badge || `Angebot ${code}`,
            is_in_stock: live.is_in_stock !== false,
            category: 'deals'
          };
        })
      : specialOffersData.map((offer) => {
          const live = menuItems.find(
            (m) =>
              m.id === offer.id ||
              (m.number && m.number.toUpperCase() === offer.code.toUpperCase())
          );
          if (!live) {
            return {
              ...offer,
              name: offer.title,
              prices: { single: offer.price },
              formattedPrice: `${offer.price.toFixed(2).replace('.', ',')} €`,
              is_in_stock: true,
              toppings: offer.description || '',
              category: 'deals'
            };
          }

          const unitPrice =
            typeof live.price === 'number' ? live.price : live.prices?.single || offer.price;

          const imagesList =
            Array.isArray(live.images) && live.images.length > 0
              ? live.images
              : [live.image_url || live.image || offer.image];

          return {
            ...offer,
            ...live,
            id: offer.id,
            code: offer.code,
            title: offer.title || live.name,
            name: offer.title || live.name,
            description:
              offer.description ||
              (live.desc ? live.desc.replace(/\n\+?\s*/g, ' • ') : offer.description),
            details: offer.details || live.desc || live.toppings,
            toppings: offer.details || live.desc || live.toppings,
            price: unitPrice,
            prices: live?.prices || { single: unitPrice },
            formattedPrice: `${unitPrice.toFixed(2).replace('.', ',')} €`,
            image: imagesList[0],
            image_url: imagesList[0],
            images: imagesList,
            badge: live.badge || `Angebot ${offer.code}`,
            is_in_stock: live.is_in_stock !== false,
            category: 'deals'
          };
        });

  const liveOffers = [...unsortedOffers].sort((a, b) => {
    const codeA = a.code && a.code !== 'Angebot' ? String(a.code) : 'ZZZ';
    const codeB = b.code && b.code !== 'Angebot' ? String(b.code) : 'ZZZ';
    return codeA.localeCompare(codeB, undefined, { numeric: true });
  });

  const getStepWidth = () => {
    const el = sliderRef.current;
    if (!el) return 340;
    const firstCard = el.querySelector('.offer-card');
    if (!firstCard) return el.clientWidth * 0.85;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '22') || 22;
    return firstCard.offsetWidth + gap;
  };

  const updateSliderState = () => {
    const el = sliderRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < maxScroll - 8);

    const step = getStepWidth();
    const stepsCount = maxScroll > 8 ? Math.max(1, Math.round(maxScroll / step) + 1) : 1;
    setTotalSlides(stepsCount);
    if (maxScroll <= 8) {
      setActiveSlide(0);
    } else {
      const idx = Math.min(stepsCount - 1, Math.max(0, Math.round(scrollLeft / step)));
      setActiveSlide(idx);
    }
  };

  useEffect(() => {
    updateSliderState();
    const onResize = () => updateSliderState();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [liveOffers.length]);

  const scrollByStep = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = getStepWidth();
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
    setTimeout(updateSliderState, 350);
  };

  const scrollToSlide = (idx) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = getStepWidth();
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
    setTimeout(updateSliderState, 350);
  };

  return (
    <section className="section" id="angebote">
      <div className="section-heading offers-section-heading">
        <div>
          <h2>
            Unsere <span>Angebote</span>
          </h2>
          <p>Leckere Vielfalt zu besten Preisen – für jeden Geschmack das Richtige.</p>
        </div>

        <div className="offers-header-actions">
          {totalSlides > 1 && (
            <div className="slider-nav-arrows offers-slider-controls">
              <div className="slider-dots">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`slider-dot ${activeSlide === idx ? 'active' : ''}`}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Angebot ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                className={`slider-arrow-btn ${!canScrollLeft ? 'disabled' : ''}`}
                onClick={() => scrollByStep('left')}
                disabled={!canScrollLeft}
                aria-label="Vorheriges Angebot"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className={`slider-arrow-btn ${!canScrollRight ? 'disabled' : ''}`}
                onClick={() => scrollByStep('right')}
                disabled={!canScrollRight}
                aria-label="Nächstes Angebot"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          <button
            className="section-link"
            onClick={onShowAllOffers}
            aria-label="Alle Angebote ansehen"
          >
            Alle Angebote ansehen <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="offers-slider-wrapper">
        <div
          className="offers-slider-track"
          ref={sliderRef}
          onScroll={updateSliderState}
        >
          {liveOffers.map((offer) => {
            const inStock = offer.is_in_stock !== false;
            return (
              <article className="offer-card" key={offer.id} style={{ opacity: inStock ? 1 : 0.65 }}>
                <div
                  className="offer-image"
                  onClick={() => inStock && setCustomizingOffer(offer)}
                  style={{ cursor: inStock ? 'pointer' : 'default' }}
                >
                  <span className="offer-badge">
                    {offer.code &&
                    !String(offer.code).toLowerCase().startsWith('dish-') &&
                    !String(offer.code).toLowerCase().startsWith('offer-')
                      ? offer.code
                      : 'Angebot'}
                  </span>
                  <img src={offer.image} alt={offer.title} loading="lazy" />
                  {!inStock && (
                    <span
                      className="offer-badge"
                      style={{ background: '#334155', color: '#ffffff', right: '10px', left: 'auto' }}
                    >
                      Ausverkauft
                    </span>
                  )}
                </div>

                <div className="offer-body">
                  <h3>{offer.title}</h3>
                  <p className="offer-desc">
                    {offer.description ? offer.description.replace(/\n\+?\s*/g, ' • ') : ''}
                  </p>

                  <div className="offer-bottom">
                    <strong>{offer.formattedPrice}</strong>
                    {inStock ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                          type="button"
                          className="customize-btn"
                          onClick={() => setCustomizingOffer(offer)}
                          title="Zutaten, Getränke & Wünsche anpassen"
                        >
                          <SlidersHorizontal size={13} />
                          <span>Anpassen</span>
                        </button>

                        <button
                          className="small-order"
                          onClick={() => setCustomizingOffer(offer)}
                          title="Wunschzutaten & Extras anpassen"
                        >
                          <Plus size={14} style={{ marginRight: '4px' }} />
                          Hinzufügen
                        </button>
                      </div>
                    ) : (
                      <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '700' }}>
                        Nicht vorrätig
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Offer / Combo Customization Modal */}
      {customizingOffer && (
        <CustomizeItemModal
          item={customizingOffer}
          isOpen={Boolean(customizingOffer)}
          onClose={() => setCustomizingOffer(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );
}
