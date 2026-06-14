import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter,
  Sun, Moon, Menu, X, ChevronDown, Star, Quote, ArrowRight,
  Calendar, Users, MessageSquare, Utensils, Leaf, Award, ImageOff
} from 'lucide-react';

// ============ FALLBACK IMAGES ============
const fallbackImages = {
  coffee: [
    'https://images.pexels.com/photos/1269045/pexels-photo-1269045.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1462070/pexels-photo-1462070.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1493831/pexels-photo-1493831.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  hero: [
    'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/42249/pexels-photo-42249.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200',
  ],
  latteArt: [
    'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1472348/pexels-photo-1472348.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  cafeInterior: [
    'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  barista: [
    'https://images.pexels.com/photos/2239630/pexels-photo-2239630.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  food: [
    'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/357573/pexels-photo-357573.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  dessert: [
    'https://images.pexels.com/photos/6270431/pexels-photo-6270431.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2066675/pexels-photo-2066675.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  portrait: [
    'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  ],
};

// ============ IMAGE WITH FALLBACK COMPONENT ============
const ImageWithFallback = ({
  src,
  alt,
  fallbackCategory = 'coffee',
  className = '',
  ...props
}: {
  src: string;
  alt: string;
  fallbackCategory?: keyof typeof fallbackImages;
  className?: string;
  [key: string]: unknown;
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
    setFallbackIndex(0);
  }, [src]);

  const handleError = () => {
    const fallbacks = fallbackImages[fallbackCategory];
    if (fallbackIndex < fallbacks.length - 1) {
      setFallbackIndex(prev => prev + 1);
      setImgSrc(fallbacks[fallbackIndex + 1]);
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className={`${className} bg-gradient-to-br from-light-taupe/20 to-light-sage/20 dark:from-dark-charcoal dark:to-dark-olive/20 flex items-center justify-center`}>
        <div className="text-center p-4">
          <ImageOff className="w-8 h-8 mx-auto mb-2 text-light-taupe/50 dark:text-dark-olive/50" />
          <span className="text-xs text-light-taupe/70 dark:text-dark-olive/70">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  );
};

// ============ LOADING SCREEN ============
const LoadingScreen = ({ isLoading }: { isLoading: boolean }) => (
  <AnimatePresence>
    {isLoading && (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-light-ivory dark:bg-dark-espresso"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="heading-lg font-display text-dark-espresso dark:text-dark-cream">
            Urban Pour
          </h1>
        </motion.div>
        <div className="loader" />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-caption text-dark-espresso/60 dark:text-dark-cream/60"
        >
          Crafting your experience...
        </motion.p>
      </motion.div>
    )}
  </AnimatePresence>
);

// ============ NAVIGATION ============
const Navigation = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'reservations', label: 'Reservations' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Coffee className="w-8 h-8 text-light-gold dark:text-dark-gold" />
              <span className="heading-sm font-display">Urban Pour</span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                  className={`relative text-sm font-medium tracking-wide transition-colors ${
                    activeSection === item.id
                      ? 'text-light-gold dark:text-dark-gold'
                      : 'text-dark-espresso/70 dark:text-dark-cream/70 hover:text-dark-espresso dark:hover:text-dark-cream'
                  }`}
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 0 }}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-light-gold dark:bg-dark-gold rounded-full"
                    />
                  )}
                </motion.a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <motion.button
                onClick={toggleTheme}
                className="p-2.5 rounded-full bg-light-beige/50 dark:bg-dark-charcoal/50 hover:bg-light-beige dark:hover:bg-dark-charcoal transition-colors"
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-5 h-5 text-dark-gold" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-5 h-5 text-dark-espresso" />
                </motion.div>
              )}
            </AnimatePresence>
              </motion.button>

              <motion.button
                onClick={() => scrollToSection('reservations')}
                className="hidden md:block btn-primary text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Reserve Now
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-full bg-light-beige/50 dark:bg-dark-charcoal/50"
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-light-ivory dark:bg-dark-espresso lg:hidden pt-24"
          >
            <div className="section-container">
              <div className="flex flex-col gap-4">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`text-2xl font-display py-3 border-b border-light-beige dark:border-dark-charcoal ${
                      activeSection === item.id
                        ? 'text-light-gold dark:text-dark-gold'
                        : 'text-dark-espresso dark:text-dark-cream'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// ============ HERO SECTION ============
const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const floatX = useSpring(mouseX, springConfig);
  const floatY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set((clientX - centerX) / 30);
      mouseY.set((clientY - centerY) / 30);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const heroImages = [
    'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/42249/pexels-photo-42249.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200',
  ];

  const title = "Where Coffee Meets Luxury";
  const subtitle = "Experience handcrafted coffee, artisanal cuisine, and serene luxury in the heart of New Delhi.";

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Images with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div className="absolute inset-0 grid grid-cols-3">
          {heroImages.map((img, index) => (
            <div key={index} className="relative overflow-hidden">
              <ImageWithFallback
                src={img}
                alt="Luxury coffee experience"
                fallbackCategory="hero"
                className="absolute inset-0 w-[200%] h-full object-cover opacity-40 dark:opacity-30"
                style={{ objectPosition: 'center' }}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-light-ivory/80 via-light-ivory/60 to-light-ivory dark:from-dark-espresso/90 dark:via-dark-espresso/80 dark:to-dark-espresso" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-light-ivory/50 dark:to-dark-espresso/50" />

      {/* Floating Coffee Elements */}
      <motion.div
        style={{ x: floatX, y: floatY }}
        className="absolute top-20 left-10 opacity-20 dark:opacity-10"
      >
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Coffee className="w-16 h-16 text-dark-espresso dark:text-dark-cream" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: useTransform(floatX, v => -v), y: useTransform(floatY, v => -v * 0.5) }}
        className="absolute top-40 right-20 opacity-20 dark:opacity-10"
      >
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Leaf className="w-20 h-20 text-light-sage dark:text-dark-olive" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: useTransform(floatX, v => v * 0.5), y: useTransform(floatY, v => v * 0.8) }}
        className="absolute bottom-40 left-20 opacity-30 dark:opacity-20"
      >
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <Award className="w-14 h-14 text-light-gold dark:text-dark-gold" />
        </motion.div>
      </motion.div>

      {/* Hero Content */}
      <motion.div style={{ opacity }} className="relative z-10 section-container text-center">
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-8"
        >
          <span className="text-caption text-light-gold dark:text-dark-gold">
            Premium Cafe in New Delhi
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="font-display font-semibold text-center max-w-5xl mx-auto mb-8 text-[clamp(2.5rem,6vw,5rem)] md:text-[clamp(3rem,7vw,7rem)] md:whitespace-nowrap"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.03,
              },
            },
          }}
        >
          {title.split('').map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-body-lg max-w-2xl mx-auto mb-12 text-dark-espresso/70 dark:text-dark-cream/70"
        >
          {subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#reservations"
            className="btn-primary group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Reserve a Table
            <motion.span
              className="ml-2 inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.span>
          </motion.a>
          <motion.a
            href="#menu"
            className="btn-secondary group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Menu
            <Utensils className="w-4 h-4 ml-2" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center text-dark-espresso/50 dark:text-dark-cream/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs font-medium tracking-widest uppercase mb-2">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};

// ============ ABOUT SECTION ============
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { number: '15+', label: 'Years of Excellence' },
    { number: '50k+', label: 'Happy Guests' },
    { number: '120+', label: 'Artisan Menu Items' },
    { number: '4.9', label: 'Guest Rating', icon: Star },
  ];

  const features = [
    {
      icon: Coffee,
      title: 'Premium Coffee',
      description: 'Single-origin beans from the world\'s finest plantations, roasted to perfection.',
    },
    {
      icon: Utensils,
      title: 'Gourmet Dining',
      description: 'Farm-to-table cuisine crafted by award-winning chefs using local ingredients.',
    },
    {
      icon: Leaf,
      title: 'Peaceful Ambience',
      description: 'A serene urban sanctuary designed for relaxation, work, and meaningful connections.',
    },
    {
      icon: Award,
      title: 'Luxury Experience',
      description: 'Impeccable service and attention to detail in every moment of your visit.',
    },
  ];

  return (
    <section id="about" className="section-padding bg-light-beige/30 dark:bg-dark-charcoal/30">
      <div ref={ref} className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-caption text-light-gold dark:text-dark-gold mb-4 block">Our Story</span>
          <h2 className="heading-lg mb-6">Crafting Luxury,<br />One Cup at a Time</h2>
          <p className="text-body max-w-2xl mx-auto">
            Founded in the heart of New Delhi, Urban Pour represents a new paradigm in cafe culture—
            where artisanal craftsmanship meets contemporary elegance, and every visit becomes a memorable experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 group hover:shadow-soft-lg transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="w-14 h-14 rounded-2xl bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center mb-6 group-hover:bg-light-gold/20 dark:group-hover:bg-dark-gold/20 transition-colors"
              >
                <feature.icon className="w-7 h-7 text-light-gold dark:text-dark-gold" />
              </motion.div>
              <h3 className="heading-sm mb-3">{feature.title}</h3>
              <p className="text-body text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Decorative Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20 relative rounded-3xl overflow-hidden h-64 md:h-80"
        >
          <ImageWithFallback
            src="https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Luxury cafe interior"
            fallbackCategory="cafeInterior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-espresso/60 to-transparent flex items-center">
            <div className="p-8 md:p-12 max-w-lg">
              <p className="text-dark-cream/90 text-lg md:text-xl font-display leading-relaxed">
                "Every corner tells a story of passion, precision, and the pursuit of perfection."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-y border-light-taupe/30 dark:border-dark-olive/30"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-display font-semibold text-light-gold dark:text-dark-gold mb-2">
                {stat.number}{stat.icon && <Star className="w-6 h-6 inline ml-1" />}
              </div>
              <p className="text-caption text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ============ MENU SECTION ============
const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('coffees');

  const categories = [
    { id: 'coffees', label: 'Signature Coffees', icon: Coffee },
    { id: 'teas', label: 'Artisan Teas', icon: Leaf },
    { id: 'breakfast', label: 'Gourmet Breakfast', icon: Utensils },
    { id: 'brunch', label: 'Brunch Specials', icon: Utensils },
    { id: 'desserts', label: 'Desserts', icon: Coffee },
    { id: 'dining', label: 'Fine Dining', icon: Award },
  ];

  const menuItems = {
    coffees: [
      {
        name: 'Ethiopian Yirgacheffe',
        description: 'Single-origin, light roast with bright citrus and floral notes',
        price: '₹350',
        image: 'https://images.pexels.com/photos/1269045/pexels-photo-1269045.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Bestseller',
      },
      {
        name: 'Colombian Supremo',
        description: 'Rich, full-bodied with caramel sweetness and nutty undertones',
        price: '₹380',
        image: 'https://images.pexels.com/photos/1462070/pexels-photo-1462070.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Lavender Latte',
        description: 'Signature espresso with lavender-infused milk and honey drizzle',
        price: '₹420',
        image: 'https://images.pexels.com/photos/1472348/pexels-photo-1472348.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'House Special',
      },
      {
        name: 'Pour-Over V60',
        description: 'Hand-poured precision brewing for the coffee connoisseur',
        price: '₹450',
        image: 'https://images.pexels.com/photos/1493831/pexels-photo-1493831.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Cold Brew Elixir',
        description: '24-hour steep, smooth with chocolate and cherry notes',
        price: '₹320',
        image: 'https://images.pexels.com/photos/1462068/pexels-photo-1462068.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Golden Turmeric Cortado',
        description: 'Espresso with turmeric, ginger, and oat milk',
        price: '₹380',
        image: 'https://images.pexels.com/photos/2399757/pexels-photo-2399757.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Plant-Based',
      },
    ],
    teas: [
      {
        name: 'Darjeeling First Flush',
        description: 'Premium single-estate from the Himalayan foothills',
        price: '₹320',
        image: 'https://images.pexels.com/photos/1637252/pexels-photo-1637252.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Jasmine Pearl Oolong',
        description: 'Hand-rolled leaves infused with jasmine blossoms',
        price: '₹380',
        image: 'https://images.pexels.com/photos/1579669/pexels-photo-1579669.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Matcha Ceremonial',
        description: 'Stone-ground Uji matcha, served traditionally',
        price: '₹450',
        image: 'https://images.pexels.com/photos/1579668/pexels-photo-1579668.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Premium',
      },
      {
        name: 'Chai Masala Royale',
        description: 'Spiced blend with Assam tea, cardamom, and saffron',
        price: '₹280',
        image: 'https://images.pexels.com/photos/2399758/pexels-photo-2399758.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
    breakfast: [
      {
        name: 'Truffle Eggs Benedict',
        description: 'Poached eggs, truffle hollandaise, brioche',
        price: '₹650',
        image: 'https://images.pexels.com/photos/1524359/pexels-photo-1524359.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Chef\'s Choice',
      },
      {
        name: 'Avocado Toast Supreme',
        description: 'Sourdough, smashed avocado, poached egg, dukkah',
        price: '₹480',
        image: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Belgian Waffles',
        description: 'Maple syrup, fresh berries, whipped cream',
        price: '₹420',
        image: 'https://images.pexels.com/photos/3734093/pexels-photo-3734093.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Granola Paradise Bowl',
        description: 'House-made granola, Greek yogurt, seasonal fruits',
        price: '₹380',
        image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
    brunch: [
      {
        name: 'Lobster Eggs Florentine',
        description: 'Buttery lobster, spinach, Mornay sauce',
        price: '₹950',
        image: 'https://images.pexels.com/photos/357573/pexels-photo-357573.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Weekend Special',
      },
      {
        name: 'Shakshuka Royale',
        description: 'Spiced tomato, baked eggs, feta, sourdough',
        price: '₹520',
        image: 'https://images.pexels.com/photos/1294704/pexels-photo-1294704.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'French Toast Brioche',
        description: 'Caramelized banana, mascarpone, maple pecan',
        price: '₹480',
        image: 'https://images.pexels.com/photos/1482049/pexels-photo-1482049.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
    desserts: [
      {
        name: 'Tiramisu Classico',
        description: 'Traditional recipe, mascarpone, espresso-soaked ladyfingers',
        price: '₹450',
        image: 'https://images.pexels.com/photos/6270431/pexels-photo-6270431.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Signature',
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Molten Valrhona chocolate center, vanilla gelato',
        price: '₹480',
        image: 'https://images.pexels.com/photos/2066675/pexels-photo-2066675.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Crème Brûlée',
        description: 'Madagascar vanilla, caramelized sugar crust',
        price: '₹420',
        image: 'https://images.pexels.com/photos/6270435/pexels-photo-6270435.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Cheesecake New York Style',
        description: 'Cream cheese, graham crust, berry compote',
        price: '₹450',
        image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
    dining: [
      {
        name: 'Herb-Crusted Lamb Rack',
        description: 'Pistachio crust, rosemary jus, vegetables',
        price: '₹1,450',
        image: 'https://images.pexels.com/photos/10721/meat-vegetable-hand-plate.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Chef\'s Signature',
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon, lemon butter, asparagus',
        price: '₹1,200',
        image: 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Truffle Risotto',
        description: 'Arborio rice, porcini, Parmigiano-Reggiano',
        price: '₹850',
        image: 'https://images.pexels.com/photos/2066694/pexels-photo-2066694.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Butter Chicken Moderne',
        description: 'Tandoori spice, tomato butter, naan',
        price: '₹720',
        image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=400',
        tag: 'Fusion',
      },
    ],
  };

  return (
    <section id="menu" className="section-padding">
      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-caption text-light-gold dark:text-dark-gold mb-4 block">Our Menu</span>
          <h2 className="heading-lg mb-6">Crafted with Passion</h2>
          <p className="text-body max-w-2xl mx-auto">
            Every dish tells a story of artisanal dedication, premium ingredients, and culinary artistry.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-dark-espresso text-white dark:bg-dark-gold dark:text-dark-espresso shadow-soft'
                  : 'bg-light-beige dark:bg-dark-charcoal text-dark-espresso dark:text-dark-cream hover:bg-light-taupe dark:hover:bg-dark-olive/30'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <category.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{category.label}</span>
              <span className="sm:hidden">{category.label.split(' ')[0]}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {menuItems[activeCategory as keyof typeof menuItems]?.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    fallbackCategory="coffee"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {item.tag && (
                    <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-light-gold dark:bg-dark-gold text-dark-espresso rounded-full">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="heading-sm">{item.name}</h3>
                    <span className="text-lg font-display font-semibold text-light-gold dark:text-dark-gold">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-body text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

// ============ GALLERY SECTION ============
const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const images = [
    {
      src: 'https://images.pexels.com/photos/42249/pexels-photo-42249.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Latte Art',
      span: 'col-span-2 row-span-2',
    },
    {
      src: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Cafe Interior',
      span: 'col-span-1 row-span-1',
    },
    {
      src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Coffee Beans',
      span: 'col-span-1 row-span-1',
    },
    {
      src: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Dessert',
      span: 'col-span-1 row-span-2',
    },
    {
      src: 'https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Ambiance',
      span: 'col-span-1 row-span-1',
    },
    {
      src: 'https://images.pexels.com/photos/2239630/pexels-photo-2239630.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Barista',
      span: 'col-span-2 row-span-1',
    },
    {
      src: 'https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Coffee Pouring',
      span: 'col-span-1 row-span-1',
    },
    {
      src: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Gourmet Food',
      span: 'col-span-1 row-span-1',
    },
  ];

  return (
    <section id="gallery" className="section-padding bg-light-beige/30 dark:bg-dark-charcoal/30">
      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-caption text-light-gold dark:text-dark-gold mb-4 block">Gallery</span>
          <h2 className="heading-lg mb-6">Visual Stories</h2>
          <p className="text-body max-w-2xl mx-auto">
            Step into our world through captivating visuals—every moment crafted with intention.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4"
        >
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${image.span}`}
              onClick={() => setLightboxImage(image.src)}
              whileHover={{ scale: 0.98 }}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                fallbackCategory="cafeInterior"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-dark-espresso/0 group-hover:bg-dark-espresso/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-espresso/90 backdrop-blur-md"
              onClick={() => setLightboxImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <ImageWithFallback
                  src={lightboxImage}
                  alt="Gallery image"
                  fallbackCategory="cafeInterior"
                  className="max-w-full max-h-[80vh] rounded-2xl shadow-soft-xl"
                />
              </motion.div>
              <button
                className="absolute top-6 right-6 p-3 bg-white/10 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors"
                onClick={() => setLightboxImage(null)}
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

// ============ TESTIMONIALS SECTION ============
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Author & Food Critic',
      content: 'Urban Pour redefined my understanding of what a cafe can be. The Ethiopian Yirgacheffe was transformative—bright, floral, and utterly captivating. This is the future of Indian cafe culture.',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Vikram Malhotra',
      role: 'Entrepreneur',
      content: 'As someone who works from cafes often, Urban Pour is a revelation. The ambiance strikes the perfect balance between refined elegance and cozy warmth. I\'ve met some of my most important clients here.',
      rating: 5,
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Ananya Kapoor',
      role: 'Designer',
      content: 'Every corner of Urban Pour is Instagram-worthy, but what captivates me more is the genuine warmth of the staff. They remember my order, my favorite spot, and always have a thoughtful recommendation.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Rajesh Verma',
      role: 'Chef & Restaurant Owner',
      content: 'From a culinary perspective, Urban Pour is exceptional. Their attention to ingredient sourcing and presentation rivals Michelin-starred establishments. The truffle risotto is simply outstanding.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Neha Gupta',
      role: 'Travel Blogger',
      content: 'I\'ve visited cafes across the globe—from Melbourne to Vienna—and Urban Pour holds its own against the best. It\'s the kind of place that makes you fall in love with coffee all over again.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="experiences" className="section-padding">
      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-caption text-light-gold dark:text-dark-gold mb-4 block">Guest Experiences</span>
          <h2 className="heading-lg mb-6">Stories Worth Sharing</h2>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 sm:p-12 text-center"
            >
              <Quote className="w-10 h-10 mx-auto mb-6 text-light-gold/30 dark:text-dark-gold/30" />
              <p className="text-body-lg mb-8 leading-relaxed">
                "{testimonials[currentIndex].content}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <ImageWithFallback
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fallbackCategory="portrait"
                  className="w-14 h-14 rounded-full object-cover border-2 border-light-gold dark:border-dark-gold"
                />
                <div className="text-left">
                  <h4 className="font-display font-semibold">{testimonials[currentIndex].name}</h4>
                  <p className="text-caption">{testimonials[currentIndex].role}</p>
                </div>
              </div>
              <div className="flex justify-center gap-1 mt-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-light-gold dark:text-dark-gold fill-current" />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-8 bg-light-gold dark:bg-dark-gold'
                    : 'bg-light-taupe dark:bg-dark-olive/50 hover:bg-light-gold dark:hover:bg-dark-gold'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============ RESERVATION SECTION ============
const ReservationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    specialRequests: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
  ];

  const occasions = [
    'Casual Visit', 'Business Meeting', 'Date Night', 'Birthday', 'Anniversary', 'Other',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="reservations" className="section-padding bg-light-beige/30 dark:bg-dark-charcoal/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-light-gold blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-light-sage blur-3xl" />
      </div>

      <div ref={ref} className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-caption text-light-gold dark:text-dark-gold mb-4 block">Reservations</span>
            <h2 className="heading-lg mb-6">Reserve Your<br />Sanctuary</h2>
            <p className="text-body mb-8">
              Whether it's an intimate morning coffee ritual, a business meeting, or a special celebration,
              we craft every experience around you.
            </p>

            {/* Decorative Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 rounded-2xl overflow-hidden h-48 relative"
            >
              <ImageWithFallback
                src="https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Elegant cafe dining area"
                fallbackCategory="cafeInterior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-espresso/40 to-transparent" />
            </motion.div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <h4 className="font-medium">Opening Hours</h4>
                  <p className="text-body text-sm">Mon - Sun: 8:00 AM - 11:00 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-body text-sm">Mehrauli Road, New Delhi, India</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <h4 className="font-medium">Call Us</h4>
                  <p className="text-body text-sm">+91 11 4567 8900</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 sm:p-10 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                    placeholder="+91 ..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Number of Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Time
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Occasion</label>
                <select
                  value={formData.occasion}
                  onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors"
                >
                  <option value="">Select occasion</option>
                  {occasions.map((occ) => (
                    <option key={occ} value={occ}>{occ}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Special Requests
                </label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-light-ivory dark:bg-dark-charcoal border border-light-taupe/30 dark:border-dark-olive/30 focus:border-light-gold dark:focus:border-dark-gold outline-none transition-colors resize-none"
                  rows={3}
                  placeholder="Allergies, preferences, seating requests..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <span>Confirmed!</span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      ✓
                    </motion.span>
                  </motion.span>
                ) : (
                  <>
                    Request Reservation
                    <Users className="w-4 h-4 ml-2" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============ CONTACT SECTION ============
const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="section-padding">
      <div ref={ref} className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-caption text-light-gold dark:text-dark-gold mb-4 block">Find Us</span>
          <h2 className="heading-lg mb-6">Visit Our Space</h2>
          <p className="text-body max-w-2xl mx-auto">
            We'd love to welcome you. Come discover why Urban Pour is New Delhi's premier destination for coffee and culinary artistry.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Location Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card overflow-hidden h-96 lg:h-auto relative rounded-2xl"
          >
            <ImageWithFallback
              src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Urban Pour location - New Delhi"
              fallbackCategory="cafeInterior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-espresso/70 via-dark-espresso/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <MapPin className="w-10 h-10 mb-3 text-light-gold" />
              <p className="font-display text-xl mb-1">Mehrauli Road</p>
              <p className="text-dark-cream/80">New Delhi, India 110030</p>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-8 sm:p-10 space-y-8"
          >
            <div>
              <h3 className="heading-sm mb-4">Urban Pour</h3>
              <p className="text-body">
                A sanctuary for coffee lovers and culinary enthusiasts. Every visit is a journey into artisanal excellence.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-body text-sm">Mehrauli Road, New Delhi, India</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-body text-sm">+91 11 4567 8900</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-body text-sm">hello@urbanpour.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-light-gold/10 dark:bg-dark-gold/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-light-gold dark:text-dark-gold" />
                </div>
                <div>
                  <p className="font-medium">Hours</p>
                  <p className="text-body text-sm">Mon - Sun: 8:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-light-beige dark:bg-dark-charcoal flex items-center justify-center hover:bg-light-gold/20 dark:hover:bg-dark-gold/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-light-beige dark:bg-dark-charcoal flex items-center justify-center hover:bg-light-gold/20 dark:hover:bg-dark-gold/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-light-beige dark:bg-dark-charcoal flex items-center justify-center hover:bg-light-gold/20 dark:hover:bg-dark-gold/20 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============ FOOTER ============
const Footer = () => {
  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reservations', href: '#reservations' },
    { label: 'Contact', href: '#contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ];

  return (
    <footer className="bg-dark-espresso text-dark-cream py-20">
      <div className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#home"
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <Coffee className="w-8 h-8 text-dark-gold" />
              <span className="heading-sm font-display">Urban Pour</span>
            </motion.a>
            <p className="text-dark-cream/70 max-w-md mb-6">
              Where coffee meets luxury. A sanctuary in the heart of New Delhi,
              where every cup tells a story of artisanal excellence and timeless elegance.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-dark-gold/20 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-dark-cream/70 hover:text-dark-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold mb-6">Stay Updated</h4>
            <p className="text-dark-cream/70 text-sm mb-4">
              Subscribe for exclusive offers, new menu launches, and events.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/10 text-sm outline-none focus:border-dark-gold/50 transition-colors placeholder:text-dark-cream/40"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2.5 rounded-full bg-dark-gold text-dark-espresso font-medium text-sm hover:bg-dark-gold/90 transition-colors"
              >
                Join
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-dark-cream/50 text-sm">
            © 2024 Urban Pour. All rights reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-dark-cream/50 hover:text-dark-cream/80 text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============ MAIN APP ============
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    } else {
      setIsDark(prefersDark);
    }

    // Simulate loading for assets
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-light-ivory dark:bg-dark-espresso transition-colors duration-500">
      <LoadingScreen isLoading={isLoading} />
      <Navigation isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
