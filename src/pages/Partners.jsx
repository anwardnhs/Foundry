import { Link } from "react-router-dom";
import { RiArrowRightLine } from "react-icons/ri";
import "./AccessPages.css";

const ways = [
  {
    title: "Build on Commons",
    body: "Use Commons Cloud, Data, Enterprise, and Commons Intelligence to deliver services for your own customers, with infrastructure designed for African institutions.",
  },
  {
    title: "Grow with ventures",
    body: "Commons Ventures backs ambitious companies early and supports them as they scale, as our work with portfolio companies across the continent shows.",
  },
  {
    title: "Serve institutions together",
    body: "We partner with governments and major operators to digitise public services and expand cloud infrastructure, including joint ventures in East Africa.",
  },
];

export default function Partners() {
  return (
    <main className="commons-access demo-page">
      <div className="access-wrap">
        <p className="access-kicker">Commons · Partner Network</p>
        <h1>Partner with Commons.</h1>
        <p className="simple-lead">
          We work with companies, investors, and institutions that want to build
          dependable digital infrastructure for Africa. If that sounds like your
          organisation, we would like to hear from you.
        </p>
        <div className="simple-grid">
          {ways.map((item) => (
            <section key={item.title} className="simple-card">
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </section>
          ))}
        </div>
        <div className="access-actions">
          <Link className="access-primary" to="/contact">
            Start a partnership conversation <RiArrowRightLine />
          </Link>
          <Link className="access-secondary" to="/about">
            Learn about Commons
          </Link>
        </div>
      </div>
    </main>
  );
}
