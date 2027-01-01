import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BRAND } from '@/config/brand';
import { NAVIGATION } from '@/config/navigation';
import BrandLogo from '@/components/BrandLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isShowroom = location.pathname === '/';
  const normalizedPath = location.pathname.replace(/\/$/, '') || '/';
  const activePath = normalizedPath.startsWith('/capabilities/') ? '/services'
    : normalizedPath.startsWith('/products/') ? '/portfolio'
      : normalizedPath.startsWith('/industries/') || normalizedPath.startsWith('/insights/') ? '/blog'
        : normalizedPath.startsWith('/start-a-project') ? '/contact' : normalizedPath;
  const transparent = isShowroom && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <nav
      aria-label="Primary navigation"
      className={isShowroom ? `showroom-navbar${scrolled ? ' is-scrolled' : ''}` : 'elqavon-site-nav fixed inset-x-0 top-0 z-50 border-b border-secondary/10 bg-white/90 text-foreground shadow-[0_12px_40px_rgba(7,20,38,0.08)] backdrop-blur-2xl transition-all duration-500 ease-expo'}
    >
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8${isShowroom ? ' showroom-navbar-inner' : ''}`}>
        <div className={`flex h-[72px] items-center justify-between lg:h-20${isShowroom ? ' showroom-navbar-row' : ''}`}>
          <Link
            to="/"
            aria-label={`${BRAND.name} home`}
            className={isShowroom ? 'showroom-brand-lockup' : 'flex items-center rounded-xl transition'}
          >
            <BrandLogo eager className={isShowroom ? 'showroom-brand-logo' : 'h-auto w-[142px] sm:w-[160px]'} />
            {isShowroom && <span className="showroom-brand-tagline">{BRAND.tagline}</span>}
          </Link>

          <div className={`hidden items-center gap-0.5 lg:flex${isShowroom ? ' showroom-navigation' : ''}`}>
            {NAVIGATION.map(link => {
              const active = activePath === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={isShowroom
                    ? `showroom-navigation-link${active ? ' is-active' : ''}`
                    : `relative rounded-lg px-3 py-2 text-[13px] font-medium transition ${active ? 'text-primary' : 'text-muted-foreground hover:bg-secondary/5 hover:text-secondary'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full ${transparent ? 'bg-accent' : 'bg-primary'}`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className={`hidden items-center gap-2.5 lg:flex${isShowroom ? ' showroom-nav-cta' : ''}`}>
            <Link to="/start-a-project/">
              <Button className="group h-10 rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90">
                Start a Project
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(current => !current)}
            className={isShowroom ? 'showroom-menu-toggle' : 'rounded-lg p-2 text-secondary transition hover:bg-secondary/5 lg:hidden'}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-navigation"
            className={`overflow-hidden border-t border-secondary/10 bg-white text-foreground shadow-2xl lg:hidden${isShowroom ? ' showroom-mobile-panel' : ''}`}
          >
            <div className="space-y-1 px-4 py-4">
              {NAVIGATION.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    activePath === link.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                  }`}
                  aria-current={activePath === link.path ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <div className="space-y-2 pt-3">
                <Link to="/start-a-project/">
                  <Button className="w-full rounded-xl bg-primary font-semibold text-white">
                    Start a Project
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
