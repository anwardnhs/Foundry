import { Link } from "react-router-dom";
import { RiArrowRightLine } from "react-icons/ri";
import "./AccessPages.css";

export default function NotFound() {
  return (
    <main className="commons-access demo-page">
      <div className="access-wrap">
        <p className="access-kicker">Commons · 404</p>
        <h1>We could not find that page.</h1>
        <p className="simple-lead">
          The page may have moved, or the address may not be quite right. You can
          return home, or explore the sections below.
        </p>
        <div className="access-actions">
          <Link className="access-primary" to="/">
            Return home <RiArrowRightLine />
          </Link>
          <Link className="access-secondary" to="/newsroom">
            Visit the newsroom
          </Link>
          <Link className="access-secondary" to="/contact">
            Contact Commons
          </Link>
        </div>
      </div>
    </main>
  );
}
