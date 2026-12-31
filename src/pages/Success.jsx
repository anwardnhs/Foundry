import { Link } from "react-router-dom";
import { RiArrowRightLine } from "react-icons/ri";
import "./AccessPages.css";

const support = [
  {
    title: "Onboarding with care",
    body: "Advanced onboarding helps your team adopt Commons with confidence, from first setup through to everyday use across your organisation.",
  },
  {
    title: "Support you can plan around",
    body: "Priority support, dedicated account management on larger plans, and clear service levels keep critical work moving when it matters most.",
  },
  {
    title: "Teams that succeed together",
    body: "Commons Intelligence can help customer success teams draft responses from approved documentation, so answers stay fast, consistent, and accountable.",
  },
];

export default function Success() {
  return (
    <main className="commons-access demo-page">
      <div className="access-wrap">
        <p className="access-kicker">Commons · Customer Success</p>
        <h1>Success, supported.</h1>
        <p className="simple-lead">
          Choosing a platform is only the start. Our customer success approach
          helps institutions get lasting value from Commons, with onboarding,
          support, and a team that understands regulated work.
        </p>
        <div className="simple-grid">
          {support.map((item) => (
            <section key={item.title} className="simple-card">
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </section>
          ))}
        </div>
        <div className="access-actions">
          <Link className="access-primary" to="/contact">
            Talk to our team <RiArrowRightLine />
          </Link>
          <Link className="access-secondary" to="/pricing">
            See plans and support
          </Link>
        </div>
      </div>
    </main>
  );
}
