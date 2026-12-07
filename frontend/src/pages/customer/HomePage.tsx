import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass, ArrowRight, ShieldCheck, Award, HeartHandshake,
  Car, Users, Headphones, Star, CheckCircle2, Sparkles, MapPin,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Video, Anchor, Plane, Play, Pause
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { fetchPublicTours, fetchCategories } from '../../store/slices/tourSlice';
import { TourCard } from '../../components/tours/TourCard';
import {
  DesertSafariIcon,
  DhowCruiseIcon,
  CulturalHeritageIcon,
  LuxuryPrivateIcon,
  GroupToursIcon,
  CarTransfersIcon
} from '../../components/common/CategoryIcons';

interface ReelClip {
  src: string;
  title: string;
  location: string;
  badge: string;
}

const QATAR_REEL_CLIPS: ReelClip[] = [
  {
    src: '/qatar-experience-5.mp4',
    title: '4×4 Desert Safari & Dune Bashing',
    location: 'Sealine & Inland Sea',
    badge: 'Desert Adventure',
  },
  {
    src: '/14326077_3840_2160_30fps.mp4',
    title: 'Traditional Wooden Dhow Cruise',
    location: 'Doha Corniche & Bay',
    badge: 'Maritime Heritage',
  },
  {
    src: '/qatar-experience-2.mp4',
    title: 'Doha Night Skyline & City Drive',
    location: 'West Bay & Lusail',
    badge: 'City & Nightlife',
  },
  {
    src: '/qatar-experience-4.mp4',
    title: 'Museum of Islamic Art',
    location: 'Doha Waterfront',
    badge: 'Art & Culture',
  },
  {
    src: '/qatar-experience-3.mp4',
    title: 'National Museum of Qatar',
    location: 'Doha Heritage District',
    badge: 'Iconic Landmarks',
  },
  {
    src: '/qatar-experience-6.mp4',
    title: 'Jet Ski & Coastal Water Sports',
    location: 'Arabian Gulf Coastline',
    badge: 'Sea Activities',
  },
];

const CLIP_DURATION_MS = 6000;

/**
 * Single-frame cinematic showcase player that smoothly cross-fades across all Qatar activities.
 */
const CinematicReelPlayer: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const activeClip = QATAR_REEL_CLIPS[activeIndex];
  const nextIndex = (activeIndex + 1) % QATAR_REEL_CLIPS.length;

  const goToClip = (index: number) => {
    setActiveIndex((index + QATAR_REEL_CLIPS.length) % QATAR_REEL_CLIPS.length);
    setProgress(0);
  };

  // Sync video playback with active clip and pause state
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        video.currentTime = 0;
        if (!isPaused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];
    if (!activeVideo) return;
    if (isPaused) {
      activeVideo.pause();
    } else {
      activeVideo.play().catch(() => {});
    }
  }, [isPaused, activeIndex]);

  // Smooth auto-advance timer across all activity chapters
  useEffect(() => {
    if (isPaused) return;
    const stepMs = 50;
    const increment = (stepMs / CLIP_DURATION_MS) * 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setActiveIndex((current) => (current + 1) % QATAR_REEL_CLIPS.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);
    return () => clearInterval(timer);
  }, [isPaused]);

  const togglePlay = () => {
    setIsPaused((prev) => !prev);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Main Single Wide Cinema Frame */}
      <div className="relative rounded-3xl overflow-hidden shadow-[0_28px_70px_-15px_rgba(30,10,18,0.45)] border-2 border-amber-400/50 bg-slate-950 group">
        <div
          onClick={togglePlay}
          className="relative w-full aspect-video bg-slate-950 overflow-hidden cursor-pointer select-none"
          title={isPaused ? 'Click to resume reel' : 'Click to pause reel'}
        >
          {/* Cross-fading stacked video layers */}
          {QATAR_REEL_CLIPS.map((clip, idx) => {
            const isActive = idx === activeIndex;
            const shouldPreload = isActive || idx === nextIndex;
            return (
              <video
                key={clip.src}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={clip.src}
                preload={shouldPreload ? 'auto' : 'metadata'}
                autoPlay={isActive}
                loop
                muted
                playsInline
                className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              />
            );
          })}

          {/* Subtle top & bottom cinema vignettes for crisp contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 z-20 pointer-events-none" />

          {/* Top-left subtle reel label */}
          <div className="absolute top-4 left-4 sm:top-5 sm:left-6 z-30 flex items-center gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-amber-400/40 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
              <span className={`w-1.5 h-1.5 rounded-full ${isPaused ? 'bg-amber-400/60' : 'bg-amber-400 animate-pulse'}`} />
              Imperial Qatar Showreel
            </span>
          </div>

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToClip(activeIndex - 1);
            }}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/55 hover:bg-black/80 text-white hover:text-amber-300 border border-white/25 backdrop-blur-md shadow-xl transition-all opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95"
            aria-label="Previous activity clip"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToClip(activeIndex + 1);
            }}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/55 hover:bg-black/80 text-white hover:text-amber-300 border border-white/25 backdrop-blur-md shadow-xl transition-all opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95"
            aria-label="Next activity clip"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Center Pause Overlay when paused */}
          {isPaused && (
            <div className="absolute inset-0 bg-black/35 flex items-center justify-center z-[25] pointer-events-none transition-all">
              <div className="w-16 h-16 rounded-full bg-[#F1A825] text-slate-950 flex items-center justify-center shadow-2xl">
                <Play className="w-7 h-7 ml-0.5 fill-current" />
              </div>
            </div>
          )}

          {/* Bottom Activity Caption & Segmented Reel Progress HUD */}
          <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-6 space-y-3">
            <div className="flex items-end justify-between gap-4">
              <div className="text-left">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#F1A825] text-slate-950 shadow-sm">
                    {activeClip.badge}
                  </span>
                  <span className="text-[11px] font-medium text-amber-200/95 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    {activeClip.location}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-white drop-shadow-md">
                  {activeClip.title}
                </h3>
              </div>

              <div className="flex items-center gap-2.5 flex-shrink-0">
                <span className="hidden sm:inline text-xs font-bold tracking-wider text-white/80">
                  0{activeIndex + 1} / 0{QATAR_REEL_CLIPS.length}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="p-2.5 rounded-full bg-white/15 hover:bg-[#F1A825] text-white hover:text-slate-950 border border-white/25 backdrop-blur-md transition-all shadow-lg"
                  aria-label={isPaused ? 'Play showcase reel' : 'Pause showcase reel'}
                >
                  {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* 6 Segmented Reel Progress Bars */}
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
              {QATAR_REEL_CLIPS.map((clip, idx) => {
                const barWidth =
                  idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;
                return (
                  <button
                    key={clip.src}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToClip(idx);
                    }}
                    className="group/bar py-1 text-left cursor-pointer"
                    aria-label={`Play ${clip.title}`}
                  >
                    <div className="h-1 w-full rounded-full bg-white/25 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#F1A825] to-amber-300 rounded-full transition-[width] duration-75"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Activity Chapter Strip Below Frame */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-4">
        {QATAR_REEL_CLIPS.map((clip, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={clip.src}
              type="button"
              onClick={() => goToClip(idx)}
              className={`px-3 py-2.5 rounded-xl border text-left transition-all ${
                isActive
                  ? 'bg-[#601934] border-[#F1A825] text-white shadow-lg scale-[1.02]'
                  : 'bg-white/90 hover:bg-white border-amber-300/40 hover:border-amber-400 text-slate-700 shadow-sm'
              }`}
            >
              <span
                className={`block text-[10px] font-bold uppercase tracking-wider ${
                  isActive ? 'text-amber-300' : 'text-qatar-maroon'
                }`}
              >
                0{idx + 1} • {clip.badge}
              </span>
              <span className="block font-serif text-xs font-bold mt-0.5 line-clamp-1">
                {clip.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { featuredTours, tours, loading } = useSelector(
    (state: RootState) => state.tours
  );

  const [showAllTours, setShowAllTours] = useState(false);
  const [heroCycleKey, setHeroCycleKey] = useState(0);

  // Repeating orderly animation cycle for Hero Section
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroCycleKey((prev) => prev + 1);
    }, 8500); // 8.5 seconds per complete orderly cycle
    return () => clearInterval(timer);
  }, []);

  // Coordinated orderly animation variants
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.22, // Strict orderly step-by-step delay
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: -14,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      },
    },
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const heroBadgeVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  useEffect(() => {
    dispatch(fetchPublicTours({}));
    dispatch(fetchCategories());
  }, [dispatch]);

  // Fallback featured tours if none marked
  const displayFeatured = (featuredTours && featuredTours.length > 0)
    ? featuredTours.slice(0, 6)
    : (tours || []).slice(0, 6);

  const visibleTours = showAllTours
    ? (tours && tours.length > 0 ? tours : displayFeatured)
    : displayFeatured;

  const transferServices = (tours || []).filter(
    (t) => t.category?.slug === 'car-rentals-and-transfers'
  );

  // Why choose ITQ pillars styled with refined Qatari luxury hospitality icons
  const whyChooseUs = [
    {
      num: '01',
      icon: Compass,
      title: 'Experienced Tour Guides',
      desc: 'Licensed multilingual cultural guides passionate about sharing Qatar’s authentic history and modern wonders.',
      tag: 'Licensed Guides',
    },
    {
      num: '02',
      icon: Award,
      title: 'Professional Drivers',
      desc: 'Expert desert marshals certified in extreme dune navigation and defensive VIP road transport.',
      tag: 'Desert Marshals',
    },
    {
      num: '03',
      icon: Car,
      title: 'Comfortable Transportation',
      desc: 'Pristine fleet of modern air-conditioned 4x4 SUVs and luxury executive touring coaches.',
      tag: 'Pristine 4x4 Fleet',
    },
    {
      num: '04',
      icon: ShieldCheck,
      title: 'Safety First',
      desc: 'Comprehensive off-road insurance, top-tier safety gear, roll cages, satellite GPS, and first-aid kits on every tour.',
      tag: '100% Insured Fleet',
    },
    {
      num: '05',
      icon: Sparkles,
      title: 'Personalized Experiences',
      desc: 'Tailored itineraries for couples, families, VIP delegations, and corporate gatherings.',
      tag: 'Tailor-Made VIP',
    },
    {
      num: '06',
      icon: Headphones,
      title: 'Excellent Customer Support',
      desc: 'Dedicated concierge team available 7 days a week with rapid response via WhatsApp and phone.',
      tag: '7 Days a Week',
    },
  ];

  const sampleTestimonials = [
    {
      name: 'Sarah Mitchell',
      country: 'United Kingdom',
      tour: 'Full Day Desert Safari',
      rating: 5,
      review:
        'An unforgettable journey across the desert! The dune bashing was exhilarating, and the private camp setup with open buffet BBQ was world-class. Our driver Tariq was a true professional. [Sample Review]',
    },
    {
      name: 'Khalid Al-Marri',
      country: 'UAE',
      tour: 'Dhow Cruise With Dinner (BBQ)',
      rating: 5,
      review:
        'Sailing on Doha Bay at dusk while viewing the lit-up West Bay skyline is magical. Freshly grilled BBQ served right on the dhow. Highly recommended for couples and families! [Sample Review]',
    },
    {
      name: 'Elena Rostova',
      country: 'Germany',
      tour: 'Museum & Cultural Tour',
      rating: 5,
      review:
        'The National Museum of Qatar and Museum of Islamic Art were breathtaking. Imperial Tours made everything seamless from hotel pickup to knowledgeable commentary. [Sample Review]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* SECTION 1: HERO BANNER (Layout Inspired by Travel Vibes Reference) */}
      <section className="relative min-h-[96vh] flex flex-col justify-between pt-32 sm:pt-36 pb-14 z-20">
        {/* Background Image - Clean, bright, and vibrant (isolated overflow-hidden so dropdowns are not cut off) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/hero-banner.jpg"
            alt="Discover Qatar with Imperial Tours"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle top shading for navbar readability, zero heavy black tint over the image */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 min-h-[420px] flex items-center">
          <AnimatePresence mode="wait">
            {/* Left Hero Content: Staggered Orderly Cascade (Eyebrow -> Headline 1 -> Headline 2 -> Description -> Buttons) */}
            <motion.div
              key={heroCycleKey}
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl text-left text-white space-y-6"
            >
              {/* Step 1: Animated Eyebrow Pill */}
              <motion.div
                variants={heroBadgeVariants}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-yellow-400 text-slate-900 text-xs font-bold tracking-widest uppercase backdrop-blur-md shadow-xl"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-600 animate-spin" style={{ animationDuration: '8s' }} />
                <span>Imperial Tours Qatar • Premier Destination Management</span>
              </motion.div>

              {/* Step 2 & 3: Headline with Orderly Slide-Up & Shimmering Gold */}
              <motion.h1
                variants={heroItemVariants}
                className="font-sans text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              >
                <span className="inline-block">Explore Qatar</span>
                <br />
                <span className="inline-block animate-text-shimmer animate-pulse-glow">
                  With Imperial Tours
                </span>
              </motion.h1>

              {/* Step 4: Subtitle Description */}
              <motion.p
                variants={heroItemVariants}
                className="text-base sm:text-lg text-slate-100 max-w-xl font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
              >
                Discover breathtaking desert dunes, luxury dhow cruises, cultural landmarks, and personalized tours across Qatar. Create unforgettable memories with our hand-crafted experiences.
              </motion.p>

              {/* Step 5: Action Buttons (With Exact Icons from Reference Image) */}
              <motion.div
                variants={heroItemVariants}
                className="pt-2 flex flex-wrap items-center gap-4"
              >
                {/* Primary Button: Book Tour Packages with Plane & Arrow Icons */}
                <Link
                  to="/tours"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#F1A825] hover:bg-[#E59F1C] text-slate-950 font-black text-xs sm:text-sm rounded-full shadow-2xl hover:shadow-yellow-400/60 transition transform hover:-translate-y-1 hover:scale-105 active:scale-95 group tracking-wide relative overflow-hidden"
                >
                  {/* Continuous luxury light sheen sweep */}
                  <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-25deg] animate-button-sheen pointer-events-none" />
                  <Plane className="w-4 h-4 fill-slate-950 text-slate-950 -rotate-45 relative z-10 flex-shrink-0" />
                  <span className="relative z-10">Book Tour Packages</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 inline-block"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.8]" />
                  </motion.span>
                </Link>

                {/* Car Rent Button: Book Car Rent */}
                <Link
                  to="/tours/category/car-rentals-and-transfers"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white/95 hover:bg-amber-50 text-slate-950 font-black text-xs sm:text-sm rounded-full border-2 border-[#F1A825] shadow-2xl hover:shadow-yellow-400/50 transition transform hover:-translate-y-1 hover:scale-105 active:scale-95 tracking-wide"
                >
                  <Car className="w-4 h-4 text-[#9A5B13] flex-shrink-0" />
                  <span>Book Car Rent</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.8] text-slate-950" />
                </Link>

                {/* Secondary Button: PLAN YOUR TRIP with Play Icon & Uppercase Typography */}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-black/40 hover:bg-black/60 text-white font-bold text-xs uppercase tracking-wider rounded-full border border-white/80 hover:border-yellow-400 shadow-lg transition backdrop-blur-sm hover:-translate-y-1 hover:scale-105 active:scale-95"
                >
                  <Play className="w-3 h-3 fill-white text-white flex-shrink-0" />
                  <span>PLAN YOUR TRIP</span>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Curved Golden Wave & 5 Luxury Categories Ribbon (Matching Reference Design) */}
        <div className="relative z-30 w-full mt-auto">
          {/* Sweeping Golden Wave Divider */}
          <div className="w-full overflow-hidden leading-none -mb-[1px]">
            <svg
              viewBox="0 0 1440 50"
              fill="none"
              className="w-full h-8 sm:h-11 md:h-14 block"
              preserveAspectRatio="none"
            >
              {/* Warm Ivory fill below wave */}
              <path
                d="M0,32 Q320,6 720,14 T1440,8 L1440,50 L0,50 Z"
                fill="#FAF6EF"
              />
              {/* Glowing Golden Wave Border Line */}
              <path
                d="M0,32 Q320,6 720,14 T1440,8"
                stroke="#E5A83B"
                strokeWidth="3.5"
                fill="none"
                className="filter drop-shadow-[0_0_8px_rgba(229,168,59,0.5)]"
              />
            </svg>
          </div>

          {/* 6 Luxury Categories Horizontal Ribbon Bar */}
          <div className="bg-[#FAF6EF] border-b border-[#E6D9C8] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2D5C3]">
                {/* 1. Desert Safari Adventures */}
                <Link
                  to="/tours/category/desert-safari"
                  className="flex items-center gap-3 py-2 px-3 hover:bg-[#F3EBE0]/70 rounded-xl transition group"
                >
                  <DesertSafariIcon className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="leading-tight select-none">
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Desert Safari
                    </span>
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Adventures
                    </span>
                  </div>
                </Link>

                {/* 2. Dhow Cruise Experiences */}
                <Link
                  to="/tours/category/cruise-tours"
                  className="flex items-center gap-3 py-2 px-3 hover:bg-[#F3EBE0]/70 rounded-xl transition group"
                >
                  <DhowCruiseIcon className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="leading-tight select-none">
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Dhow Cruise
                    </span>
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Experiences
                    </span>
                  </div>
                </Link>

                {/* 3. Cultural & Heritage Tours */}
                <Link
                  to="/tours/category/cultural-historical-tours"
                  className="flex items-center gap-3 py-2 px-3 hover:bg-[#F3EBE0]/70 rounded-xl transition group"
                >
                  <CulturalHeritageIcon className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="leading-tight select-none">
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Cultural &
                    </span>
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Heritage Tours
                    </span>
                  </div>
                </Link>

                {/* 4. Luxury & Private Tours */}
                <Link
                  to="/tours"
                  className="flex items-center gap-3 py-2 px-3 hover:bg-[#F3EBE0]/70 rounded-xl transition group"
                >
                  <LuxuryPrivateIcon className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="leading-tight select-none">
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Luxury &
                    </span>
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Private Tours
                    </span>
                  </div>
                </Link>

                {/* 5. Custom Tours for Groups */}
                <Link
                  to="/contact"
                  className="flex items-center gap-3 py-2 px-3 hover:bg-[#F3EBE0]/70 rounded-xl transition group"
                >
                  <GroupToursIcon className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="leading-tight select-none">
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Custom Tours
                    </span>
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      for Groups
                    </span>
                  </div>
                </Link>

                {/* 6. Car Rentals & Transfers */}
                <Link
                  to="/tours/category/car-rentals-and-transfers"
                  className="flex items-center gap-3 py-2 px-3 hover:bg-[#F3EBE0]/70 rounded-xl transition group"
                >
                  <CarTransfersIcon className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="leading-tight select-none">
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Car Rentals &amp;
                    </span>
                    <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E293B] group-hover:text-[#7A421D] transition-colors">
                      Transfers
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED TOURS */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-amber-200/50">
        {/* Khor Al Adaid (Inland Sea) Background - Full clarity & vibrant */}
        <div className="absolute inset-0 z-0">
          <img
            src="/featured-bg.jpg"
            alt="Qatar Inland Sea Khor Al Adaid Background"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle gradient feather at top and bottom borders only */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/40 via-transparent to-[#FAF9F6]/50 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 bg-white/85 backdrop-blur-md px-8 py-6 rounded-3xl border border-white/90 shadow-xl">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-qatar-maroon bg-white/95 px-3.5 py-1 rounded-full border border-qatar-maroon/20 shadow-sm inline-block">
                Handcrafted Itineraries
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-3 drop-shadow-sm">
                Featured Tours
              </h2>
              <div className="w-20 h-1 bg-gold-500 mt-3 rounded-full" />
            </div>
            <Link
              to="/tours"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-xs font-extrabold uppercase tracking-wider shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
            >
              <span>View All {tours?.length || 27} Packages</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-200 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(visibleTours || []).map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}

          {/* View More / Show Less Button */}
          {!loading && (tours || []).length > 6 && (
            <div className="mt-12 text-center">
              {!showAllTours ? (
                <button
                  type="button"
                  onClick={() => setShowAllTours(true)}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg hover:shadow-yellow-400/50 transition transform hover:-translate-y-0.5"
                >
                  <span>View More</span>
                  <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAllTours(false)}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-yellow-400 font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition transform hover:-translate-y-0.5"
                >
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4 stroke-[2.5]" />
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: TRANSPORTATION & PRIVATE CHAUFFEUR OPTIONS */}
      {transferServices.length > 0 && (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-amber-200/50 bg-[#FAF9F6]">
          {/* Subtle Desert Heritage Pattern Backdrop */}
          <div className="absolute inset-0 z-0">
            <img
              src="/categories-bg.jpg"
              alt="Qatar Desert Heritage Background"
              className="w-full h-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/80 via-[#FAF9F6]/65 to-[#FAF9F6]/85 pointer-events-none" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 bg-white/85 backdrop-blur-md px-8 py-6 rounded-3xl border border-white/90 shadow-xl">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-qatar-maroon/10 border border-qatar-maroon/20 text-qatar-maroon text-xs font-bold uppercase tracking-widest mb-3">
                  <Car className="w-3.5 h-3.5" />
                  <span>VIP Ground Transport</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
                  Transportation Options
                </h2>
                <div className="w-20 h-1 bg-gold-500 mt-3 rounded-full" />
                <p className="text-sm text-slate-600 mt-3 max-w-2xl">
                  Seamless Hamad International Airport (DOH) pick up &amp; drop off, flexible hourly bookings, and all-day private chauffeur services across Qatar.
                </p>
              </div>

              <Link
                to="/tours/category/car-rentals-and-transfers"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-qatar-maroon hover:bg-qatar-maroon-dark text-white text-xs font-bold uppercase tracking-wider shadow-md transition self-start md:self-auto"
              >
                <span>Explore Transfers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {transferServices.map((service) => (
                <TourCard key={service.id} tour={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION: CINEMATIC VIDEO SHOWCASE - QATAR IN MOTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF9F6] via-[#F4ECE1] to-[#FAF9F6] border-y border-amber-200/60 overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-qatar-maroon/10 border border-qatar-maroon/25 text-qatar-maroon text-xs font-bold tracking-widest uppercase shadow-xs mb-3">
              <Video className="w-3.5 h-3.5 text-qatar-maroon" />
              <span>Premier Destination Management</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Explore Qatar in Motion
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-slate-700 mt-4 leading-relaxed font-normal">
              Immerse yourself in Qatar’s golden desert dunes, crystal-clear coastal waters, and iconic Doha city landmarks—from timeless cultural heritage to the dazzling modern skyline.
            </p>
          </div>

          {/* Single-Frame Luxury Cinematic Activity Showreel */}
          <CinematicReelPlayer />

          {/* Three Feature Highlights Under Video */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-amber-300/40 shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center flex-shrink-0 text-amber-700">
                <Anchor className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-slate-900 text-base">Handcrafted Wooden Dhows</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">Centuries of Qatari maritime heritage preserved in authentic, fully restored wooden vessels.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-amber-300/40 shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-xl bg-qatar-maroon/10 border border-qatar-maroon/20 flex items-center justify-center flex-shrink-0 text-qatar-maroon">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-slate-900 text-base">Spectacular Skyline Views</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">Front-row panoramas of the iconic Doha West Bay skyline, Museum of Islamic Art, and Corniche.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-amber-300/40 shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center flex-shrink-0 text-emerald-700">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-slate-900 text-base">Sunset & Dinner Cruises</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">Unwind at dusk with freshly prepared BBQ, traditional Arabic hospitality, and gentle sea waves.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE IMPERIAL TOURS QATAR? */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-y border-amber-200/60">
        {/* Full-width Qatar Beach & Skyline Background - Vibrant, clean, and fully visible */}
        <div className="absolute inset-0 z-0">
          <img
            src="/gallery-bg.jpg"
            alt="Qatar Beach and Skyline Heritage Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/35 via-transparent to-[#FAF9F6]/35 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Editorial Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14 bg-[#160D14]/90 backdrop-blur-xl px-8 py-7 rounded-3xl border border-amber-400/30 shadow-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-amber-300 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/30 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>The ITQ Distinction</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 tracking-tight drop-shadow-md">
              Why Choose Imperial Tours Qatar?
            </h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-400/80" />
              <span className="w-2 h-2 rotate-45 bg-[#F1A825] shadow-[0_0_10px_rgba(241,168,37,0.8)]" />
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-400/80" />
            </div>
            <p className="text-sm sm:text-base text-slate-200/95 font-normal mt-4 leading-relaxed">
              We hold ourselves to the highest standards of luxury hospitality, vehicle safety, and local cultural authenticity.
            </p>
          </div>

          {/* Luxury Obsidian & Gold Pillar Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {whyChooseUs.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.num}
                  className="group relative p-7 sm:p-8 rounded-2xl bg-[#160D14]/90 hover:bg-[#1E1019]/95 backdrop-blur-xl border border-amber-300/25 hover:border-amber-400/70 shadow-[0_18px_45px_rgba(0,0,0,0.35)] hover:shadow-[0_22px_55px_rgba(241,168,37,0.22)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between"
                >
                  {/* Top gold hairline shimmer */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent group-hover:via-[#F1A825] transition-all duration-500" />
                  {/* Subtle ambient corner glow on hover */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-amber-400/0 group-hover:bg-amber-400/10 blur-2xl transition-all duration-500 pointer-events-none" />

                  <div>
                    {/* Header row: Architectural Gold Medallion Icon + Editorial Number & Tag */}
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F1A825]/20 via-amber-500/10 to-[#601934]/40 border border-amber-400/40 group-hover:border-amber-300 flex items-center justify-center shadow-inner transition-all duration-300 group-hover:scale-105">
                        <Icon className="w-6 h-6 text-amber-300 group-hover:text-amber-200 transition-colors" />
                      </div>

                      <div className="text-right">
                        <span className="block font-serif text-lg font-bold text-amber-400/45 group-hover:text-amber-400/90 leading-none transition-colors">
                          {feature.num}
                        </span>
                        <span className="inline-block mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-200/90 bg-white/5 border border-amber-400/25 px-2.5 py-0.5 rounded-full">
                          {feature.tag}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2.5">
                      {feature.title}
                    </h3>
                    <p className="text-[13px] text-slate-300/95 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>

                  {/* Bottom expandable gold accent line */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="h-[2px] w-10 group-hover:w-24 bg-gradient-to-r from-[#F1A825] to-amber-200 rounded-full transition-all duration-500" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300/70 group-hover:text-amber-300 font-semibold transition-colors">
                      Imperial Standard
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: CUSTOMER TESTIMONIALS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-qatar-maroon">
            Guest Feedback
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            What Our Travelers Say
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
          <p className="text-xs text-slate-500 mt-3 italic">
            * Sample verified reviews shown below for demonstration until live client reviews are published.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sampleTestimonials.map((review, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 italic leading-relaxed mb-6">
                  "{review.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{review.name}</h4>
                  <p className="text-[11px] text-slate-500">{review.country}</p>
                </div>
                <span className="text-[10px] font-semibold text-gold-600 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                  {review.tour}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION */}
      <section className="relative pt-20 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#020B1A] via-[#051630] to-[#020B1A] text-white overflow-hidden text-center">
        {/* Ambient Warm Golden Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[680px] h-[340px] bg-amber-500/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-amber-400">
            Unforgettable Memories in the Arabian Gulf
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Your Qatar Adventure Starts Here
          </h2>
          <div className="space-y-1 text-xs sm:text-sm text-slate-300/90 max-w-xl mx-auto leading-relaxed">
            <p>Reserve your desert safari, private dhow dinner, or cultural city tour today.</p>
            <p>Instant online request submission with personalized assistance.</p>
          </div>

          <div className="pt-4 flex flex-row items-center justify-center gap-4">
            <Link
              to="/tours"
              className="px-8 py-3.5 bg-[#F1A825] hover:bg-[#E59F1C] text-slate-950 font-black text-xs uppercase tracking-wider rounded-full shadow-2xl transition transform hover:scale-105 active:scale-95"
            >
              Explore Our Tours
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-black/30 hover:bg-white/10 text-white border border-white/80 font-bold text-xs uppercase tracking-wider rounded-full transition backdrop-blur-sm hover:scale-105 active:scale-95"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
