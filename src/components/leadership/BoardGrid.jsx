import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import PersonCard from "@/components/shared/PersonCard";

// ─── Asset Imports (Kept exactly as requested) ───────────────────────────────
import murigiImg from "@/assets/images/murigi-kiprop.jpeg";
import tundeImg from "@/assets/images/tunde.webp";
import ovieImg from "@/assets/images/ovie.webp";
import kabiruImg from "@/assets/images/kabiru.png";
import davidImg from "@/assets/images/saro.webp";
import damilolaImg from "@/assets/images/damilola.webp";
import nalediImg from "@/assets/images/naledi.webp";
import taranjeetImg from "@/assets/images/taranjeet.webp";
import amiraImg from "@/assets/images/amira.webp";
import adeyemiImg from "@/assets/images/adeyemi.webp";
import ibiereImg from "@/assets/images/ibere.webp";

// ─── Board Data (Updated from your leadership.js structure) ───────────────────
const boardMembers = [
  {
    id: "murigi",
    fullName: "Mr. Murigi Kiprop",
    title: "Chairman of the Board",
    image: murigiImg,
    bio: "Kiprop is a seasoned executive with over 25 years of experience in corporate governance and strategic leadership. He has served on multiple boards across Africa and is known for his expertise in scaling businesses in emerging markets.",
    colorTheme: "bg-[#273442]", // Deep Brand Navy
  },
  {
    id: "tunde",
    fullName: "Mr. Tunde Adesanya",
    title: "Chief Executive Officer",
    image: tundeImg,
    bio: "Adesanya served as CEO of Commons Cloud before becoming the CEO of Commons. He has a strong background in technology and business strategy, having led several successful digital transformation initiatives across various industries.",
    colorTheme: "bg-[#355F83]", // Ocean Blue
  },
  {
    id: "ovie",
    fullName: "Mr. Ovie Ejiro",
    title: "Chief Financial Officer",
    image: ovieImg,
    bio: "Ejiro is a finance veteran with extensive experience in corporate finance, investment banking, and financial planning. He has been instrumental in driving Commons's financial strategy and ensuring sustainable growth.",
    colorTheme: "bg-[#4338CA]", // Indigo
  },
  {
    id: "kabiru",
    fullName: "Mr. Kabiru Mohammed",
    title: "Non-Executive Director",
    image: kabiruImg,
    bio: "Chief Investment Officer of Danhassan & Co. He represents Danhassan & Co., a strategic shareholder in Commons, on the Commons board and brings experience in infrastructure investment and capital allocation.",
    colorTheme: "bg-[#B45309]",
  },
  {
    id: "david",
    fullName: "Mr. David Saro",
    title: "Non-Executive Director",
    image: davidImg,
    bio: "Saro is a co-founder, former President & Chief Technology Officer of Commons and has been instrumental in the company's growth and success. With a strong background in software engineering and product development, he continues to drive innovation within the organization.",
    colorTheme: "bg-[#BE123C]", // Rose
  },
  {
    id: "damilola",
    fullName: "Mrs. Damilola Shonibar",
    title: "Independent Non-Executive Director",
    image: damilolaImg,
    bio: "Shonibar is a seasoned executive with extensive experience in corporate governance, risk management, and strategic planning. She has served on several boards across Africa and is known for her expertise in driving organizational growth and sustainability. ",
    colorTheme: "bg-[#0F766E]", // Teal
  },
  {
    id: "naledi",
    fullName: "Ms. Naledi Dlamini",
    title: "Independent Non-Executive Director",
    image: nalediImg,
    bio: "Dlamini is a technology and innovation expert with a strong background in digital transformation and business strategy. She has held leadership roles in several multinational companies and is passionate about driving technological advancements in Africa.  ",
    colorTheme: "bg-[#5B21B6]", // Deep Violet
  },
  {
    id: "taranjeet",
    fullName: "Mr. Taranjeet Bhatia",
    title: "Independent Non-Executive Director",
    image: taranjeetImg,
    bio: "Bhatia is the CEO of Bhatia Capital, a leading investment firm focused on emerging markets. He has extensive experience in finance, investment strategy, and corporate governance, and has served on the boards of several successful companies across Africa.",
    colorTheme: "bg-[#047857]", // Emerald
  },
  {
    id: "amira",
    fullName: "Mrs. Amira Bekele",
    title: "Independent Non-Executive Director",
    image: amiraImg,
    bio: "Bekele is a Senior Partner at Bekele & Associates, a leading law firm specializing in corporate law and international business transactions. She has advised numerous multinational corporations on regulatory compliance and corporate governance matters. ",
    colorTheme: "bg-[#C2410C]", // Orange
  },
  {
    id: "adeyemi",
    fullName: "Mr. Adeyemi Bankole",
    title: "Independent Non-Executive Director",
    image: adeyemiImg,
    bio: "Bankole is the founder and CEO of Bankole Consulting, a firm that provides strategic advisory services to businesses in Africa. He has a strong background in business development, corporate strategy, and market expansion. ",
    colorTheme: "bg-[#1D4ED8]", // Royal Blue
  },
  {
    id: "ibiere",
    fullName: "Ms. Ibiere Briggs",
    title: "Independent Non-Executive Director",
    image: ibiereImg,
    bio: "Briggs is a Cybersecurity and risk management expert with over 15 years of experience in the technology sector. She has held senior positions in several multinational companies and is passionate about promoting cybersecurity awareness and best practices across industries.  ",
    colorTheme: "bg-[#86198F]", // Fuchsia
  },
];

export default function BoardGrid() {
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
      className="bg-[#EFF4F8] py-16 lg:py-20 font-sans border-b border-rule"
      aria-label="Board of Directors"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-12">
          <h2 className="text-[36px] sm:text-[44px] font-medium text-[#273442] leading-[1.1] tracking-tight">
            Board of Directors
          </h2>
          <p className="text-[16px] text-[#485765] leading-[1.6] max-w-xl">
            Our board combines decades of public sector governance with deep
            technical expertise. They provide the oversight required to scale
            Commons's infrastructure securely across highly regulated
            continental markets.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch"
        >
          {boardMembers.map((person) => (
            <motion.div key={person.id} variants={fadeUp} className="h-full">
              <PersonCard person={person} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
