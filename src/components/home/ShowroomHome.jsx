import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BedDouble,
  Building2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Factory,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  Pause,
  Play,
  Puzzle,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Star,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { COMPANY } from '@/config/company';
import { SHOWROOM_PRODUCTS } from '@/config/showroomProducts';

const INDUSTRIES = [
  { icon: Landmark, label: 'Banks & Financial Services' },
  { icon: ShoppingCart, label: 'Retail & Wholesale' },
  { icon: HeartPulse, label: 'Healthcare & Hospitals' },
  { icon: GraduationCap, label: 'Education & Universities' },
  { icon: Landmark, label: 'Government & Public Sector' },
  { icon: BedDouble, label: 'Hospitality & Hotels' },
  { icon: Factory, label: 'Manufacturing & Industrial' },
  { icon: Truck, label: 'Transport & Logistics' },
  { icon: Building2, label: 'Enterprises & Corporates' },
];

const BENEFITS = [
  { icon: ShieldCheck, label: 'Secure & Reliable' },
  { icon: Settings, label: 'Scalable & Flexible' },
  { icon: Puzzle, label: 'Integrated & Interoperable' },
  { icon: TrendingUp, label: 'Multi-Location Management' },
  { icon: Headphones, label: 'Local Support & Deployment' },
  { icon: Star, label: 'Built for Growth' },
];

const MotionLink = motion(Link);

function ProductCard({ product, index, visibleOnMobile = false, reduceMotion, isActivePage = true }) {
  return (
    <MotionLink
      to={product.path}
      className={`showroom-product-card${visibleOnMobile ? '' : ' showroom-product-card--mobile-hidden'}`}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      whileFocus={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.055, ease: [0.2, 0.75, 0.25, 1] }}
      aria-label={`${product.name}. ${product.summary} View product details.`}
      aria-hidden={isActivePage === false}
      tabIndex={isActivePage === false ? -1 : undefined}
      data-product-index={index}
    >
      <span className="showroom-product-art">
        <img className="showroom-product-art-img" src={product.artwork.src} alt={product.artwork.alt} loading="lazy" />
      </span>
      <span className="showroom-product-copy">
        <span className="showroom-product-name">{product.name}</span>
        <span className="showroom-product-summary">{product.summary}</span>
        <span className="showroom-product-explore" aria-hidden="true">Explore solution <ArrowRight /></span>
      </span>
    </MotionLink>
  );
}

function DesktopProductCarousel({ reduceMotion }) {
  const productsPerPage = 6;
  const pageCount = Math.ceil(SHOWROOM_PRODUCTS.length / productsPerPage);
  const [activePage, setActivePage] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [wheelInteracting, setWheelInteracting] = useState(false);
  const wheelCooldown = useRef(null);
  const wheelLocked = useRef(false);
  const interacting = pointerInside || focusInside || wheelInteracting;

  useEffect(() => {
    if (reduceMotion || autoPaused || interacting) return undefined;
    const timer = window.setTimeout(() => {
      setActivePage(page => (page + 1) % pageCount);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [activePage, autoPaused, interacting, pageCount, reduceMotion]);

  useEffect(() => () => window.clearTimeout(wheelCooldown.current), []);

  const goToPage = page => setActivePage((page + pageCount) % pageCount);
  const handleWheel = event => {
    const horizontalDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.2 ? event.deltaX : 0;
    if (Math.abs(horizontalDelta) < 24) return;

    event.preventDefault();
    setWheelInteracting(true);
    window.clearTimeout(wheelCooldown.current);
    wheelCooldown.current = window.setTimeout(() => {
      setWheelInteracting(false);
      wheelLocked.current = false;
    }, 900);

    if (wheelLocked.current) return;
    wheelLocked.current = true;
    goToPage(activePage + (horizontalDelta > 0 ? 1 : -1));
  };
  const handleBlur = event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusInside(false);
  };

  return (
    <div
      className="showroom-desktop-carousel"
      role="region"
      aria-label="ELQAVON product carousel"
      aria-roledescription="carousel"
      onPointerEnter={() => setPointerInside(true)}
      onPointerLeave={() => setPointerInside(false)}
      onFocusCapture={() => setFocusInside(true)}
      onBlurCapture={handleBlur}
      onWheel={handleWheel}
    >
      <div className="showroom-carousel-toolbar">
        <span className="showroom-carousel-page-status" aria-live="polite" aria-atomic="true">
          Products {String(activePage * productsPerPage + 1).padStart(2, '0')}–{String(Math.min((activePage + 1) * productsPerPage, SHOWROOM_PRODUCTS.length)).padStart(2, '0')} of {SHOWROOM_PRODUCTS.length}
        </span>
        <button type="button" className="showroom-carousel-arrow" onClick={() => goToPage(activePage - 1)} aria-label="Previous product page">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className="showroom-carousel-arrow" onClick={() => goToPage(activePage + 1)} aria-label="Next product page">
          <ChevronRight aria-hidden="true" />
        </button>
        <button
          type="button"
          className="showroom-carousel-pause"
          onClick={() => setAutoPaused(paused => !paused)}
          aria-label={autoPaused ? 'Resume automatic product slides' : 'Pause automatic product slides'}
          aria-pressed={autoPaused}
          disabled={reduceMotion}
        >
          {autoPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          <span>{autoPaused ? 'Play' : 'Pause'}</span>
        </button>
      </div>
      <div className="showroom-carousel-viewport" aria-live={autoPaused || interacting ? 'polite' : 'off'} aria-atomic="false">
        <div
          className="showroom-carousel-track"
          style={{ transform: `translate3d(-${activePage * 50}%, 0, 0)` }}
        >
          {Array.from({ length: pageCount }, (_, pageIndex) => {
            const first = pageIndex * productsPerPage;
            const pageProducts = SHOWROOM_PRODUCTS.slice(first, first + productsPerPage);
            return (
              <div
                className={`showroom-carousel-page${pageProducts.length < productsPerPage ? ' showroom-carousel-page--short' : ''}`}
                key={pageIndex}
                role="group"
                aria-roledescription="slide"
                aria-label={`Products ${first + 1} to ${first + pageProducts.length} of ${SHOWROOM_PRODUCTS.length}`}
                aria-hidden={pageIndex !== activePage}
              >
                {pageProducts.map((product, index) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    index={index}
                    reduceMotion={reduceMotion}
                    isActivePage={pageIndex === activePage}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="showroom-carousel-controls">
        <div className="showroom-carousel-pagination" role="group" aria-label="Choose product page">
          {Array.from({ length: pageCount }, (_, pageIndex) => (
            <button
              key={pageIndex}
              type="button"
              className={`showroom-carousel-indicator${pageIndex === activePage ? ' is-active' : ''}`}
              onClick={() => goToPage(pageIndex)}
              aria-label={`Show product page ${pageIndex + 1}`}
              aria-current={pageIndex === activePage ? 'page' : undefined}
            />
          ))}
        </div>
        <span className="showroom-carousel-page-status">Page {activePage + 1} of {pageCount}</span>
      </div>
    </div>
  );
}

function ProductEcosystem() {
  const [mobilePage, setMobilePage] = useState(0);
  const pageSize = 4;
  const pageCount = Math.ceil(SHOWROOM_PRODUCTS.length / pageSize);
  const reduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1025px)').matches
  ));

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1025px)');
    const updateDesktopMode = event => setIsDesktop(event.matches);
    setIsDesktop(desktopQuery.matches);
    desktopQuery.addEventListener('change', updateDesktopMode);
    return () => desktopQuery.removeEventListener('change', updateDesktopMode);
  }, []);

  return (
    <section className="showroom-ecosystem showroom-desktop-reveal" aria-labelledby="solution-ecosystem-title">
      <div className="showroom-ecosystem-heading">
        <span aria-hidden="true" className="showroom-heading-rule" />
        <h2 id="solution-ecosystem-title">Our Solution Ecosystem</h2>
        <span aria-hidden="true" className="showroom-heading-rule" />
      </div>
      <div className="showroom-product-grid">
        {SHOWROOM_PRODUCTS.map((product, index) => {
          const visibleOnMobile = index >= mobilePage * pageSize && index < (mobilePage + 1) * pageSize;
          return <ProductCard key={product.slug} product={product} index={index} visibleOnMobile={visibleOnMobile} reduceMotion={reduceMotion} />;
        })}
      </div>
      {isDesktop && <DesktopProductCarousel reduceMotion={reduceMotion} />}
      <div className="showroom-product-pagination" aria-label="Product pages">
        <button
          type="button"
          onClick={() => setMobilePage(page => (page + pageCount - 1) % pageCount)}
          aria-label="Previous products"
        >
          Previous
        </button>
        <span aria-live="polite">Products {mobilePage * pageSize + 1} to {Math.min((mobilePage + 1) * pageSize, SHOWROOM_PRODUCTS.length)} of {SHOWROOM_PRODUCTS.length}</span>
        <button
          type="button"
          onClick={() => setMobilePage(page => (page + 1) % pageCount)}
          aria-label="Next products"
        >
          Next
        </button>
      </div>
    </section>
  );
}

export default function ShowroomHome() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)');
    const sections = document.querySelectorAll('.showroom-desktop-reveal');
    if (!desktop.matches || reduceMotion || !('IntersectionObserver' in window)) {
      sections.forEach(section => section.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div className="showroom-home">
      <section className="showroom-hero" aria-labelledby="showroom-title">
        <img
          className="showroom-building-art"
          src="/assets/media/showroom-building-illustration-branded.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <span className="showroom-atmosphere" aria-hidden="true" />
        <span className="showroom-building-light" aria-hidden="true" />
        <span className="showroom-building-light showroom-building-light--warm" aria-hidden="true" />
        <div className="showroom-hero-copy">
          <h1 id="showroom-title">
            <motion.span initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: reduceMotion ? 0 : 0.08 }}>End-to-End</motion.span>
            <motion.strong initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.2 }}>Technology Solutions</motion.strong>
            <motion.span initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.32 }}>for a Connected World</motion.span>
          </h1>
          <motion.p initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.48 }}>ELQAVON Group designs, develops and deploys innovative software, hardware and integrated solutions that power businesses, financial institutions, enterprises and public institutions across multiple industries.</motion.p>
        </div>
      </section>

      <ProductEcosystem />

      <section className="showroom-industries showroom-desktop-reveal" aria-labelledby="industries-title">
        <h2 id="industries-title"><span />Industries<br />We Serve</h2>
        <div className="showroom-industry-list">
          {INDUSTRIES.map(({ icon: Icon, label }) => (
            <div className="showroom-industry" key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="showroom-benefits showroom-desktop-reveal" aria-label="ELQAVON benefits">
        {BENEFITS.map(({ icon: Icon, label }) => (
          <div className="showroom-benefit" key={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </section>

      <footer className="showroom-contact showroom-desktop-reveal" aria-label="Contact ELQAVON">
        <Link to="/contact" className="showroom-partner-cta">Partner with ELQAVON Today <span aria-hidden="true">&gt;</span></Link>
        <p>Let's build the next generation of connected businesses and institutions together.</p>
        <div className="showroom-contact-links">
          <a href={COMPANY.website} aria-label="ELQAVON website">{COMPANY.website.replace(/^https?:\/\//, '')}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
        <span className="sr-only">{BRAND.tagline}</span>
      </footer>
    </div>
  );
}
