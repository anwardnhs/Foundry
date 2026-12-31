// ─── Categories ─────────────────────────────
// ──────────────────────────────────
import murigiImg from "@/assets/images/murigi-kiprop.jpeg";
import ovieImg from "@/assets/images/ovie.webp";
import meetimg from '@/assets/images/meeting.webp'
export const categories = [
  { id: "all", label: "All" },
  { id: "corporate", label: "Corporate" },
  { id: "product", label: "Product" },
  { id: "ventures", label: "Ventures" },
  { id: "investors", label: "Investors" },
]

// ─── Featured Story ───────────────────────────────────────────────────────────
export const featuredStory = {
  id: "cloud-mandate",
  tag: "Corporate",
  category: "corporate",
  date: "Jun 10, 2026",
  title: "Commons Cloud selected as exclusive provider for major government digital services initiative.",
  desc: "The government has chosen Commons Cloud to lead the modernization of its digital services, leveraging the company's expertise in cloud infrastructure, security, and scalability to enhance citizen engagement and service delivery.  ",
  image: "https://images.unsplash.com/photo-1618828665011-0abd973f7bb8?q=80&w=1632&auto=format&fit=crop",
  href: "/newsroom/cloud-mandate",
  readTime: "4 min read",
}

// ─── All Stories ──────────────────────────────────────────────────────────────
export const stories = [
  {
    id: "bi-beta",
    tag: "Product",
    category: "product",
    date: "May 24, 2026",
    title: "Commons Intelligence enters private beta as rollout begins across East Africa.",
    desc: "The enterprise AI suite is now live for a select group of institutional clients, with general availability expected in Q3 2026.",
    image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    href: "/newsroom/bi-beta",
    readTime: "3 min read",
    featured: false,
  },
  {
    id: "swiftpay-unicorn",
    tag: "Ventures",
    category: "ventures",
    date: "Apr 12, 2026",
    title: "Portfolio company SwiftPay reaches unicorn valuation following Series C.",
    desc: "SwiftPay, an early Commons Ventures investment, has closed a $120M Series C at a $1.2B valuation.",
    image: "https://images.unsplash.com/photo-1634936016780-65f6a77ebdd4?q=80&w=739&auto=format&fit=crop",
    href: "/newsroom/swiftpay-unicorn",
    readTime: "2 min read",
    featured: false,
  },
  {
    id: "q1-results",
    tag: "Investors",
    category: "investors",
    date: "Mar 30, 2026",
    title: "Commons reports strong Q1 2026 performance with 14% YoY revenue growth.",
    desc: "Group revenue for Q1 2026 reached $1.02B, driven by continued expansion of Commons Cloud and strong enterprise software renewals.",
    image: ovieImg,
    href: "/newsroom/q1-results",
    readTime: "5 min read",
    featured: false,
  },
  {
    id: "kiprop-chairman",
    tag: "Corporate",
    category: "corporate",
    date: "Jan 15, 2026",
    title: "Former Accenture Executive Murigi Kiprop appointed as Commons Chairman.",
    desc: "The board has appointed former Accenture East Africa Managing Director Murigi Kiprop as Non-Executive Chairman, following the end of the previous chairman’s term.",
    image: murigiImg, // <--- Use the imported variable here, NO QUOTES
    href: "/newsroom/kiprop-chairman",
    readTime: "3 min read",
    featured: false,
  },
  {
    id: "kigali-ai",
    tag: "Product",
    category: "product",
    date: "Dec 4, 2025",
    title: "Commons opens expanded AI Research Centre in Kigali.",
    desc: "The new facility will focus on developing advanced AI solutions for enterprise clients across Africa, with a particular emphasis on natural language processing and predictive analytics.  ",
    image: "https://images.unsplash.com/photo-1648708511872-5426c0f29c27?q=80&w=931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    href: "/newsroom/kigali-ai",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: "nimc-renewal",
    tag: "Corporate",
    category: "corporate",
    date: "Oct 22, 2025",
    title: "Commons Data renews NIMC national digital identity hosting mandate for 5 years.",
    desc: "The renewal ensures continued support for Nigeria's national digital identity infrastructure, providing secure and scalable cloud services for millions of citizens. ",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxV3Kws973euW9-aNN90csO3qGs5h5OsL4uriSp3Kwrg&s=10",
    href: "/newsroom/nimc-renewal",
    readTime: "3 min read",
    featured: false,
  },
  {
    id: "eastafrica-jv",
    tag: "Ventures",
    category: "ventures",
    date: "Sep 8, 2025",
    title: "Commons Ventures and Safaricomm form joint venture to expand cloud infrastructure in Kenya.",
    desc: "The joint venture will focus on building state-of-the-art data centers and cloud services to support the growing demand for digital transformation across East Africa. ",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2670&auto=format&fit=crop",
    href: "/newsroom/eastafrica-jv",
    readTime: "2 min read",
    featured: false,
  },
  {
    id: "fy2025-results",
    tag: "Investors",
    category: "investors",
    date: "Feb 20, 2026",
    title: "Commons reports strong FY2025 results with 14.5% revenue growth and $28.5B market capitalization.",
    desc: "The company achieved record revenue of $3.80B in FY2025, driven by robust performance across its cloud, software, and ventures divisions. ",
    image: meetimg,
    href: "/newsroom/fy2025-results",
    readTime: "6 min read",
    featured: false,
  },
]
// ─── Article bodies ───────────────────────────────────────────────────────────
export const storyBodies = {
  "cloud-mandate": [
    "Commons Cloud has been selected as the exclusive provider for a major government digital services initiative. The programme will modernise how citizens access public services, with a focus on reliability, security, and a simpler experience for the people who rely on those services every day.",
    "The work brings together cloud infrastructure, security, and scalability in one accountable platform. That matters for public institutions, where demand can rise quickly and where trust depends on systems that stay available and protect sensitive information.",
    "Commons will support the migration of priority services in phases, so departments can move with confidence and citizens are not asked to navigate abrupt change. Each phase is designed to keep services running while the underlying platform is strengthened.",
    "This mandate reflects a simple belief that runs through our work: African institutions deserve infrastructure built for their realities. We are proud to help build digital services that are dependable, secure, and ready to scale.",
  ],
  "bi-beta": [
    "Commons Intelligence has entered private beta, with rollout beginning across East Africa for a select group of institutional clients. The enterprise AI suite is designed for regulated teams that need answers they can trust, trace, and explain.",
    "During the beta, participating organisations will use Commons Intelligence inside their own operational boundaries. Policies, approval hierarchies, and access controls shape every response, so teams can move faster without giving up governance.",
    "Feedback from these early clients will guide the path to general availability, expected in Q3 2026. We are paying particular attention to audit trails, escalation for uncertain cases, and how the product fits the workflows teams already use.",
    "AI should not ask institutions to choose between speed and accountability. Commons Intelligence is being built so they do not have to.",
  ],
  "swiftpay-unicorn": [
    "SwiftPay, an early Commons Ventures investment, has closed a $120M Series C at a $1.2B valuation. The round marks a significant milestone for the company and for the founders and teams who have built it.",
    "Commons Ventures backed SwiftPay early because we believed in its approach to payments and in the scale of the opportunity ahead of it. That conviction has only grown as the company has expanded its reach and deepened its product.",
    "The new capital will support SwiftPay as it continues to grow. For Commons, the milestone is also a reminder of what patient, local capital can help unlock when it is paired with strong operators.",
    "We congratulate the SwiftPay team and look forward to supporting the next stage of its journey.",
  ],
  "q1-results": [
    "Commons has reported strong Q1 2026 performance, with revenue growth of 14% year on year. Group revenue for the quarter reached $1.02B.",
    "Growth was driven by continued expansion of Commons Cloud and strong enterprise software renewals. Institutions are consolidating more of their critical work on platforms they trust, and renewal strength reflects the value they place on reliability and support.",
    "We continue to invest in the infrastructure, security, and people behind that performance. Disciplined growth matters to us: expansion should strengthen the platform, not stretch it.",
    "Full details for investors are available in the investor relations section of this site.",
  ],
  "kiprop-chairman": [
    "The board has appointed Murigi Kiprop as Non-Executive Chairman of Commons, following the end of the previous chairman's term. Kiprop previously served as Managing Director of Accenture East Africa.",
    "He brings deep experience in technology, consulting, and institutional transformation across the region. That perspective will be valuable as Commons continues to grow its cloud, software, and ventures businesses.",
    "Strong governance is central to how Commons operates. The chairman leads the board in holding management to account, testing strategy, and protecting the long term interests of shareholders and customers.",
    "We welcome Murigi Kiprop to Commons and thank the outgoing chairman for his service.",
  ],
  "kigali-ai": [
    "Commons has opened an expanded AI Research Centre in Kigali. The facility will focus on advanced AI solutions for enterprise clients across Africa.",
    "Research at the centre will emphasise natural language processing and predictive analytics, with work grounded in the languages, data, and regulatory contexts of the markets we serve. Solutions built here are intended for real institutional use, not demonstrations.",
    "Kigali gives the team access to strong technical talent and a growing technology ecosystem. The expansion also creates new roles for researchers, engineers, and product specialists.",
    "This investment reflects our commitment to building African capability in artificial intelligence, close to the customers who will rely on it.",
  ],
  "nimc-renewal": [
    "Commons Data has renewed its mandate to host Nigeria's national digital identity infrastructure for NIMC for a further five years.",
    "The renewal ensures continued support for a system that millions of citizens rely on. Secure, scalable cloud services sit at the centre of that responsibility, along with the operational discipline required to keep essential services available.",
    "Digital identity is foundational infrastructure. When it works well, it helps people access services, helps institutions verify with confidence, and reduces friction across the economy.",
    "We are honoured by the continued trust placed in Commons Data and remain focused on earning it every day of the new term.",
  ],
  "eastafrica-jv": [
    "Commons Ventures and Safaricomm have formed a joint venture to expand cloud infrastructure in Kenya.",
    "The joint venture will focus on building data centres and cloud services to support growing demand for digital transformation across East Africa. Local capacity matters: it improves performance, supports data residency needs, and gives institutions more control over where their systems run.",
    "By combining Commons platform experience with a strong regional partner, the venture aims to serve enterprises and public institutions that need infrastructure they can plan around for the long term.",
    "East Africa is one of the most dynamic technology markets on the continent. We are pleased to invest further in its future.",
  ],
  "fy2025-results": [
    "Commons has reported strong FY2025 results, with revenue growth of 14.5% and a market capitalisation of $28.5B.",
    "Group revenue reached $3.80B in FY2025, driven by robust performance across our cloud, software, and ventures divisions. The result reflects sustained demand from institutions modernising critical systems, together with disciplined execution across the group.",
    "We continued to invest in data centre capacity, product development, and the people who support our customers. Those investments are made with a long horizon, in line with the trust our clients place in us.",
    "Investors can find key metrics, reports, and governance information in the investor relations section of this site.",
  ],
}
