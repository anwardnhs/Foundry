import { useId, useState } from "react";
import { RiArrowDownLine, RiArrowUpLine } from "react-icons/ri";

export default function PersonCard({ person }) {
  const [open, setOpen] = useState(false);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const bioId = "profile-" + person.id + "-" + uid;
  return (
    <article className="commons-person-card">
      <div className="commons-person-image">
        <img
          src={person.image}
          alt={person.fullName + ", " + person.title}
          loading="lazy"
        />
      </div>
      <div className="commons-person-copy">
        <h3>{person.fullName}</h3>
        <p>{person.title}</p>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={bioId}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close biography" : "Read biography"}{" "}
          {open ? <RiArrowUpLine aria-hidden="true" /> : <RiArrowDownLine aria-hidden="true" />}
        </button>
        <div id={bioId} hidden={!open} className="commons-person-bio">
          {person.bio}
        </div>
      </div>
    </article>
  );
}
