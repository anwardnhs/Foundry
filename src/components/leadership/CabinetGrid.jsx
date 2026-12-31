import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import PersonCard from "@/components/shared/PersonCard";

// ─── Asset Imports ────────────────────────────────────────────────────────────
import tundeImg from "@/assets/images/tunde.webp";
import ovieImg from "@/assets/images/ovie.webp";
import aaravImg from "@/assets/images/aarav.webp";
import felixImg from "@/assets/images/felix.webp";
import emekaImg from "@/assets/images/emeka.webp";
import solaImg from "@/assets/images/sola.webp";
import adamuImg from "@/assets/images/adamu.webp";
import angelaImg from "@/assets/images/angela.webp";
import tomiyeImg from "@/assets/images/tomiye.webp";

// ─── The Operators Data (AWS/Stripe Enterprise Tone) ──────────────────────────
const cabinet = [
  {
    id: "tunde",

    fullName: "Mr. Tunde Adesanya",
    title: "Chief Executive Officer",
    bio: "Previously served as CEO of Commons Cloud, Tunde brings a wealth of experience in technology and business strategy, having led several successful digital transformation initiatives across various industries.  ",
    image: tundeImg,
    colorTheme: "bg-[#273442]", // Navy
  },
  {
    id: "ovie",

    fullName: "Mr. Ovie Ejiro",
    title: "Chief Financial Officer",
    bio: "Ejiro is a finance veteran with extensive experience in corporate finance, investment banking, and financial planning. He has been instrumental in driving Commons's financial strategy and ensuring sustainable growth. ",
    image: ovieImg,
    colorTheme: "bg-[#4338CA]", // Indigo
  },
  {
    id: "aarav",

    fullName: "Mr. Aarav Kumar Sharma",
    title: "Chief Operating Officer",
    bio: "Sharam is a seasoned operations executive with a proven track record in scaling technology companies. He oversees Commons's operational strategy, ensuring efficiency and excellence across all business functions.  ",
    image: aaravImg,
    colorTheme: "bg-[#047857]", // Emerald
  },
  {
    id: "felix",

    fullName: "Mr. Felix Onwudiwe",
    title: "Chief Technology Officer",
    bio: "Onwudiew was the former CEO of Commons Enterprise before becoming the CTO of Commons. He has a strong background in software engineering, cloud architecture, and technology innovation, leading the development of cutting-edge solutions for clients across Africa. ",
    image: felixImg,
    colorTheme: "bg-[#B45309]", // Amber
  },
  {
    id: "emeka",

    fullName: "Mr. Emeka Osagie",
    title: "Chief Product Officer",
    bio: "Osagie is responsible for product strategy, roadmap, and innovation, ensuring that Commons's offerings meet the evolving needs of clients and the market.  ",
    image: emekaImg,
    colorTheme: "bg-[#355F83]", // Ocean Blue
  },
  {
    id: "sola",

    fullName: "Mr. Sola Adegbite",
    title: "Chief Revenue Officer",
    bio: "Adegbite is responsible for driving revenue growth, sales strategy, and market expansion across Africa. He brings a wealth of experience in business development and strategic partnerships.    ",
    image: solaImg,
    colorTheme: "bg-[#BE123C]", // Rose
  },
  {
    id: "adamu",

    fullName: "Mr. Adamu Suleiman",
    title: "General Counsel & Corporate Secretary",
    bio: "Suleiman is an accomplished legal professional with extensive experience in corporate law, regulatory compliance, and governance. He provides strategic legal counsel to the executive team and ensures that Commons operates within the bounds of applicable laws and regulations.    ",
    image: adamuImg,
    colorTheme: "bg-[#0F766E]", // Teal
  },
  {
    id: "angela",

    fullName: "Ms. Angela Ikpeama",
    title: "Chief Communications Officer",
    bio: "Ikpeama is responsible for shaping Commons's brand narrative, public relations, and internal communications. She has a strong background in corporate communications and has successfully led campaigns that enhance brand visibility and stakeholder engagement.    ",
    image: angelaImg,
    colorTheme: "bg-[#86198F]", // Fuchsia
  },
  {
    id: "tomiye",

    fullName: "Mrs. Tomiye Alagoa",
    title: "Chief People Officer",
    bio: "Alagoa leads over 14000 employees across Africa, focusing on talent acquisition, employee engagement, and organizational development. She has a proven track record in human resources management and is dedicated to fostering a positive and inclusive workplace culture.   ",
    image: tomiyeImg,
    colorTheme: "bg-[#5B21B6]", // Deep Violet
  },
];

export default function CabinetGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.05 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      className="bg-white py-16 lg:py-20 border-b border-rule font-sans"
      aria-label="Executive Management"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="w-8 h-px bg-accent" />
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-accent">
                Executive Management
              </span>
            </div>
            <h2 className="text-[36px] sm:text-[44px] font-medium text-[#273442] leading-[1.1] tracking-tight">
              Powering Commons: The Executive Team
            </h2>
          </div>
          <p className="text-[16px] text-[#485765] leading-[1.6] max-w-xl">
            The core executive team responsible for executing our continental
            mandate. Each leader brings a unique expertise, but together they
            form the strategic brain trust driving Commons's growth and
            innovation across Africa.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch"
        >
          {cabinet.map((person) => (
            <motion.div key={person.id} variants={fadeUp} className="h-full">
              <PersonCard person={person} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
