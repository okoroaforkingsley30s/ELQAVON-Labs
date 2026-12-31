import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from '@/components/effects/ScrollProgress';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const isShowroom = pathname === '/';
  const reduceMotion = useReducedMotion();

  return (
    <div className={isShowroom ? 'showroom-layout elqavon-public-site' : 'elqavon-public-site min-h-screen bg-background'}>
      {!isShowroom && <ScrollProgress />}
      <Navbar />
      <motion.main
        key={pathname}
        className={isShowroom ? 'showroom-layout-main' : 'elqavon-content-main'}
        initial={reduceMotion ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
      >
        <Outlet />
      </motion.main>
      {!isShowroom && <Footer />}
    </div>
  );
}
