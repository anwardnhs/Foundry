import { useState } from "react";
import { RiArrowDownLine, RiArrowUpLine } from "react-icons/ri";

export default function PersonCard({ person }) {
  const [open, setOpen] = useState(false);
  const bioId = "profile-" + person.id;
  return (
    <article className="commons-person-card">
      <div className="commons-person-image"><img src={person.image} alt={person.fullName} loading="lazy" /></div>
      <div className="commons-person-copy">
        <h3>{person.fullName}</h3><p>{person.title}</p>
        <button type="button" aria-expanded={open} aria-controls={bioId} onClick={() => setOpen(!open)}>
          {open ? "Close biography" : "Read biography"} {open ? <RiArrowUpLine /> : <RiArrowDownLine />}
        </button>
        <div id={bioId} hidden={!open} className="commons-person-bio">{person.bio}</div>
      </div>
    </article>
  );
}
