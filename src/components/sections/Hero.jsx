import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { RiArrowRightLine } from "react-icons/ri";

import amiraImg from "@/assets/images/amira.webp";
import tundeImg from "@/assets/images/tunde.webp";
import nalediImg from "@/assets/images/naledi.webp";
import damilolaImg from "@/assets/images/damilola.webp";

const rotatingWords = ["Everyday Work", "Growing Teams", "Modern Business"];

const arcCards = [
  {
    id: "team-1",
    src: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=85",
    fallback: nalediImg,
    alt: "African woman leader at Foundry",
    height: "h-[260px] sm:h-[330px] lg:h-[380px]",
    rotateY: 10,
    delay: 0.18,
  },
  {
    id: "team-2",
    src: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=800&q=85",
    fallback: tundeImg,
    alt: "African technology executive at Foundry",
    height: "h-[235px] sm:h-[295px] lg:h-[340px]",
    rotateY: 4,
    delay: 0.08,
  },
  {
    id: "team-3",
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=85",
    fallback: damilolaImg,
    alt: "Operations leader at Foundry",
    height: "h-[235px] sm:h-[295px] lg:h-[340px]",
    rotateY: -4,
    delay: 0.08,
  },
  {
    id: "team-4",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85",
    fallback: amiraImg,
    alt: "Engineering specialist at Foundry",
    height: "h-[260px] sm:h-[330px] lg:h-[380px]",
    rotateY: -10,
    delay: 0.18,
  },
];

const pillars = [
  {
    id: "collaborate",
    title: "Work Together Easily",
    description:
      "Keep your teams aligned with shared updates, clear ownership, and tools anyone can pick up from day one.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3ZM8 11c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: "operations",
    title: "Clear Daily Operations",
    description:
      "Track projects, requests, and daily progress in one calm workspace so nothing slips through the cracks.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3H4V6Zm0 5h7v9H6a2 2 0 0 1-2-2v-7Zm9 0h7v7a2 2 0 0 1-2 2h-5v-9Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    id: "insights",
    title: "Insights That Make Sense",
    description:
      "See what is working and where to focus next with simple, easy-to-read reports built for real decisions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
        <path
          d="M4 18h16v2H4v-2Zm2-5h3v4H6v-4Zm5-4h3v8h-3V9Zm5-5h3v13h-3V4Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [wordIndex, setWordIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activePillar, setActivePillar] = useState("collaborate");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const svgShiftX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const svgShiftY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative w-full pt-32 pb-16 lg:pt-40 lg:pb-24 bg-[#F6F9FC] overflow-hidden"
    >
      {/* ─── Unsplash Soft White Architectural Texture ─── */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-[0.22] grayscale contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F6F9FC]/65 via-white/75 to-white" />
      </div>

      {/* ─── Animated SVG Backdrop & Connecting Arcs ─── */}
      <motion.div
        style={{ x: svgShiftX, y: svgShiftY }}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          className="w-full max-w-[1440px] h-auto opacity-70"
        >
          <defs>
            <pattern
              id="hero-dot-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.2" fill="#CBD5E1" fillOpacity="0.6" />
            </pattern>
            <radialGradient id="hero-grid-mask" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="hero-fade-mask">
              <rect width="1440" height="720" fill="url(#hero-grid-mask)" />
            </mask>
          </defs>

          <rect
            width="1440"
            height="720"
            fill="url(#hero-dot-grid)"
            mask="url(#hero-fade-mask)"
          />

          <motion.path
            d="M 80 420 Q 720 560 1360 420"
            stroke="#0A2540"
            strokeOpacity="0.09"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M 160 220 Q 720 120 1280 220"
            stroke="#0A2540"
            strokeOpacity="0.07"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />

          <motion.circle
            cx="210"
            cy="210"
            r="5"
            fill="#0A2540"
            fillOpacity="0.18"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="1230"
            cy="210"
            r="6"
            fill="#0A2540"
            fillOpacity="0.18"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>

      <div className="site-container relative z-10">
        {/* ─── Centered Editorial Headline & Pill CTA ─── */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-[40px] sm:text-[56px] lg:text-[68px] leading-[1.08] tracking-[-0.03em] text-[#0A2540] mb-5">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="block font-normal text-[#425466]"
              >
                Bridging Innovation,
              </motion.span>
            </span>

            <span className="block font-bold text-[#0A2540] mt-1">
              Built for{" "}
              <span className="relative inline-block align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block text-[#0A2540]"
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>

                <svg
                  viewBox="0 0 280 14"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full h-3 overflow-visible"
                  aria-hidden="true"
                >
                  <motion.path
                    key={wordIndex}
                    d="M 4 9 Q 140 2 276 8"
                    stroke="#0A2540"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[16px] sm:text-[18px] text-[#425466] leading-[1.65] max-w-xl mx-auto mb-8 font-normal"
          >
            One simple platform to run your teams, manage daily work, and keep
            everything moving smoothly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-[#0A2540] text-white pl-7 pr-3 py-2.5 text-[14px] font-semibold transition-all duration-300 hover:bg-[#13385E] shadow-[0_14px_34px_rgba(10,37,64,0.2)]"
            >
              <span>Explore our platform</span>
              <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/25">
                <RiArrowRightLine className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* ─── Interactive 4-Card Perspective Arc Portrait Strip ─── */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 items-center gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto [perspective:1200px]">
          {arcCards.map((card) => {
            const isHovered = hoveredCard === card.id;

            return (
              <motion.div
                key={card.id}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 40, scale: 0.92, rotateY: 0 }}
                animate={
                  inView
                    ? {
                        opacity: 1,
                        y: isHovered ? -12 : 0,
                        scale: isHovered ? 1.04 : 1,
                        rotateY: isHovered ? 0 : card.rotateY,
                      }
                    : {}
                }
                transition={{
                  opacity: { duration: 0.7, delay: card.delay },
                  y: { type: "spring", stiffness: 260, damping: 22 },
                  scale: { type: "spring", stiffness: 260, damping: 22 },
                  rotateY: { type: "spring", stiffness: 220, damping: 24 },
                }}
                style={{ transformStyle: "preserve-3d" }}
                className={`${card.height} relative rounded-3xl overflow-hidden bg-[#0A2540]/10 ring-1 ring-black/[0.06] shadow-[0_20px_48px_rgba(10,37,64,0.14)] cursor-pointer`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = card.fallback;
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A2540]/25 via-transparent to-transparent" />
              </motion.div>
            );
          })}
        </div>

        {/* ─── Interactive 3-Column Feature Pillars ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule"
        >
          {pillars.map((pillar) => {
            const isActive = activePillar === pillar.id;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                onMouseEnter={() => setActivePillar(pillar.id)}
                onClick={() => setActivePillar(pillar.id)}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="relative px-5 sm:px-8 py-6 md:py-4 text-center flex flex-col items-center focus:outline-none"
              >
                <div
                  className={`mb-3 w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                    isActive
                      ? "bg-[#0A2540] text-white shadow-md"
                      : "bg-[#0A2540]/[0.06] text-[#0A2540]"
                  }`}
                >
                  {pillar.icon}
                </div>

                <h2 className="text-[18px] font-semibold text-[#0A2540] mb-2 tracking-tight">
                  {pillar.title}
                </h2>
                <p className="text-[14px] text-[#425466] leading-[1.6]">
                  {pillar.description}
                </p>

                {isActive && (
                  <motion.div
                    layoutId="hero-pillar-indicator"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="mt-4 h-0.5 w-12 rounded-full bg-[#0A2540]"
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
