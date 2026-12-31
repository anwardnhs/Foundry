import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { RiArrowDownSLine, RiArrowRightUpLine, RiMenu3Line, RiCloseLine, RiLockLine } from "react-icons/ri";
import brandMark from "@/assets/images/logo2.svg";

const products = [
  ["Cloud infrastructure", "/products/cloud"], ["Data & analytics", "/products/data"],
  ["Enterprise software", "/products/enterprise"], ["Security", "/products/security"],
  ["Commons Intelligence AI", "/commons-intelligence"]
];
const company = [["About Commons", "/about"], ["Leadership", "/leadership"], ["Newsroom", "/newsroom"],
  ["Investor relations", "/investors"], ["Careers", "/careers"]];
export default function Navbar() {
  const [menu, setMenu] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef(null);
  const location = useLocation();
  useEffect(() => { setMenu(null); setMobile(false); }, [location.pathname]);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 12);
    const outside = e => { if (!header.current?.contains(e.target)) { setMenu(null); setMobile(false); } };
    const escape = e => { if (e.key === "Escape") { setMenu(null); setMobile(false); } };
    scroll(); window.addEventListener("scroll", scroll); document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { window.removeEventListener("scroll", scroll); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  const links = (items) => items.map(([label, href]) => <NavLink key={href} to={href} onClick={() => { setMenu(null); setMobile(false); }}>{label}</NavLink>);
  return <header ref={header} className={"commons-header " + (scrolled ? "is-scrolled" : "")}>
    <div className="commons-header-inner">
      <Link to="/" className="commons-header-brand" aria-label="Commons home"><img src={brandMark} alt="" /><span>Commons</span></Link>
      <nav className="commons-desktop-nav" aria-label="Main navigation">
        {[["Products", products], ["Company", company]].map(([label, items]) => <div className="commons-nav-group" key={label}>
          <button type="button" aria-expanded={menu === label} onClick={() => setMenu(menu === label ? null : label)}>{label} <RiArrowDownSLine /></button>
          {menu === label && <div className="commons-nav-menu">{links(items)}</div>}
        </div>)}
        <NavLink to="/pricing" onClick={() => setMenu(null)}>Pricing</NavLink>
      </nav>
      <div className="commons-header-actions">
        <Link to="/login" className="commons-login"><RiLockLine /> <span>Login</span></Link>
        <Link to="/contact" className="commons-demo">Request a demo <RiArrowRightUpLine /></Link>
      </div>
      <button type="button" className="commons-menu-toggle" aria-label={mobile ? "Close navigation" : "Open navigation"} aria-expanded={mobile} onClick={() => { setMobile(!mobile); setMenu(null); }}>{mobile ? <RiCloseLine /> : <RiMenu3Line />}</button>
    </div>
    {mobile && <nav className="commons-mobile-nav" aria-label="Mobile navigation">
      <strong>Products</strong>{links(products)}<strong>Company</strong>{links(company)}
      {links([["Pricing", "/pricing"], ["Login", "/login"], ["Request a demo", "/contact"]])}
    </nav>}
  </header>;
}
