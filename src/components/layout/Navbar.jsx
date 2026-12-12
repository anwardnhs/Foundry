import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiMenuLine,
  RiCloseLine,
  RiArrowRightLine,
  RiArrowDownSLine,
  RiLockLine,
} from "react-icons/ri";
import { cn } from "@/lib/utils";
import brandMark from "@/assets/images/logo2.svg";

// ─── Simplified Menu Data ────────────────────────────────────────────────────────
const menuData = {
  products: [
    { name: "Cloud", href: "/products/cloud" },
    { name: "Data", href: "/products/data" },
    { name: "Enterprise", href: "/products/enterprise" },
    { name: "Security", href: "/products/security" },
    { name: "BridgeIntelligence AI", href: "/bridge-intelligence" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Leadership", href: "/leadership" },
    { name: "Newsroom", href: "/newsroom" },
    { name: "Investors", href: "/investors" },
    { name: "Careers", href: "/careers" },
  ],
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  // The crucial "Lights On" logic: Navbar turns dark if not on the homepage,
  // or if scrolled, or if a dropdown / mobile menu is open.
  const isHome = location.pathname === "/";
  const isDarkTheme =
    !isHome || isScrolled || activeDropdown !== null || mobileMenuOpen;

  return (
    <>
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto max-w-[1180px] h-16 pl-5 pr-3 sm:pl-6 sm:pr-3.5 rounded-full border transition-all duration-300 flex items-center justify-between",
            isScrolled || activeDropdown !== null || mobileMenuOpen
              ? "bg-white/95 backdrop-blur-xl border-[#E2E8F0] shadow-[0_14px_40px_rgba(10,37,64,0.10)]"
              : "bg-white/80 backdrop-blur-xl border-[#0A2540]/[0.08] shadow-[0_8px_28px_rgba(10,37,64,0.06)]",
          )}
        >
          {/* ── LOGO ── */}
          <Link
            to="/"
            onMouseEnter={() => setActiveDropdown(null)}
            className="flex items-center gap-2.5 relative z-50"
          >
            <img
              src={brandMark}
              alt="Foundry"
              className="h-7 w-auto object-contain"
            />
            <span className="font-sans font-bold text-[20px] tracking-tight text-[#0A2540]">
              Foundry
            </span>
          </Link>

          {/* ── DESKTOP LINKS ── */}
          <nav className="hidden lg:flex items-center gap-1.5 h-full">
            {/* Products */}
            <div
              className="relative h-full flex items-center cursor-pointer"
              onMouseEnter={() => setActiveDropdown("products")}
            >
              <span
                className={cn(
                  "px-4 py-2 rounded-full text-[14px] font-medium transition-colors inline-flex items-center gap-1",
                  activeDropdown === "products"
                    ? "bg-[#0A2540]/[0.06] text-[#0A2540]"
                    : "text-[#425466] hover:text-[#0A2540] hover:bg-[#0A2540]/[0.04]",
                )}
              >
                Products
                <RiArrowDownSLine
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    activeDropdown === "products" && "rotate-180",
                  )}
                />
              </span>

              <AnimatePresence>
                {activeDropdown === "products" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[230px] cursor-default z-50"
                  >
                    <div className="bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_20px_50px_rgba(10,37,64,0.12)] rounded-2xl p-2 flex flex-col gap-0.5">
                      {menuData.products.map((link) => (
                        <Link
                          key={link.name}
                          to={link.href}
                          onClick={() => setActiveDropdown(null)}
                          className="px-3.5 py-2.5 text-[14px] font-medium text-[#0A2540] hover:bg-[#F6F9FC] rounded-xl transition-colors"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pricing */}
            <Link
              to="/pricing"
              onMouseEnter={() => setActiveDropdown(null)}
              className={cn(
                "px-4 py-2 rounded-full text-[14px] font-medium transition-colors",
                location.pathname === "/pricing"
                  ? "bg-[#0A2540]/[0.06] text-[#0A2540]"
                  : "text-[#425466] hover:text-[#0A2540] hover:bg-[#0A2540]/[0.04]",
              )}
            >
              Pricing
            </Link>

            {/* Company */}
            <div
              className="relative h-full flex items-center cursor-pointer"
              onMouseEnter={() => setActiveDropdown("company")}
            >
              <span
                className={cn(
                  "px-4 py-2 rounded-full text-[14px] font-medium transition-colors inline-flex items-center gap-1",
                  activeDropdown === "company"
                    ? "bg-[#0A2540]/[0.06] text-[#0A2540]"
                    : "text-[#425466] hover:text-[#0A2540] hover:bg-[#0A2540]/[0.04]",
                )}
              >
                Company
                <RiArrowDownSLine
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    activeDropdown === "company" && "rotate-180",
                  )}
                />
              </span>

              <AnimatePresence>
                {activeDropdown === "company" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[230px] cursor-default z-50"
                  >
                    <div className="bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_20px_50px_rgba(10,37,64,0.12)] rounded-2xl p-2 flex flex-col gap-0.5">
                      {menuData.company.map((link) => (
                        <Link
                          key={link.name}
                          to={link.href}
                          onClick={() => setActiveDropdown(null)}
                          className="px-3.5 py-2.5 text-[14px] font-medium text-[#0A2540] hover:bg-[#F6F9FC] rounded-xl transition-colors"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* ── DESKTOP CTAs ── */}
          <div
            onMouseEnter={() => setActiveDropdown(null)}
            className="hidden lg:flex items-center gap-3 relative z-50"
          >
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[14px] font-medium text-[#425466] hover:text-[#0A2540] hover:bg-[#0A2540]/[0.04] transition-colors"
            >
              <RiLockLine className="w-4 h-4" />
              Login
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#0A2540] text-white text-[13px] font-semibold hover:bg-[#13385E] transition-all shadow-sm"
            >
              <span>Request a Demo</span>
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-white/25">
                <RiArrowRightLine className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          {/* ── MOBILE TOGGLE ── */}
          <button
            className="lg:hidden relative z-50 p-2 text-[#0A2540]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <RiCloseLine className="w-6 h-6 text-[#0A2540]" />
            ) : (
              <RiMenuLine className="w-6 h-6 text-[#0A2540]" />
            )}
          </button>
        </div>
      </header>

      {/* ── MOBILE MENU OVERLAY ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed left-4 right-4 top-24 bottom-4 z-50 rounded-2xl border border-[#E6ECF5] bg-white px-6 py-8 shadow-2xl overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <span className="text-[12px] font-bold text-subtle uppercase tracking-widest">
                  Products
                </span>
                {menuData.products.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-[18px] font-medium text-[#0A2540] border-b border-rule pb-3"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  to="/pricing"
                  className="text-[18px] font-medium text-[#0A2540] border-b border-rule pb-3"
                >
                  Pricing
                </Link>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-[12px] font-bold text-subtle uppercase tracking-widest">
                  Company
                </span>
                {menuData.company.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-[18px] font-medium text-[#0A2540] border-b border-rule pb-3"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="pt-6 border-t border-rule flex flex-col gap-3">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 text-[15px] font-medium text-[#0A2540] py-3 rounded-full border border-rule"
                >
                  <RiLockLine className="w-4 h-4" />
                  Login
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-[#0A2540] text-white w-full py-3.5 rounded-full text-[14px] font-semibold"
                >
                  Request a Demo <RiArrowRightLine className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
