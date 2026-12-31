import { useState } from "react";
import { Link } from "react-router-dom";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiEyeLine,
  RiEyeOffLine,
} from "react-icons/ri";
import brandLogo from "@/assets/images/logo2.svg";
import "./AccessPages.css";

export default function Login() {
  const [visible, setVisible] = useState(false);
  const [notice, setNotice] = useState("");
  return (
    <main className="commons-access login-page">
      <div className="login-wrap">
        <header className="login-header">
          <Link to="/" className="login-brand">
            <img src={brandLogo} alt="Commons" />
          </Link>
          <Link to="/" className="access-text-link">
            <RiArrowLeftLine /> Back to website
          </Link>
        </header>
        <div className="login-layout">
          <section className="access-panel login-panel">
            <p className="access-kicker">Account access</p>
            <h1>Sign in</h1>
            <p className="login-lead">
              Enter your Commons account details to continue.
            </p>
            <form
              className="access-form"
              onSubmit={(event) => {
                event.preventDefault();
                setNotice(
                  "Account sign-in is not connected yet. Please contact your administrator.",
                );
              }}
            >
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label>
                Password
                <span className="password-field">
                  <input
                    type={visible ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    aria-label={visible ? "Hide password" : "Show password"}
                    onClick={() => setVisible(!visible)}
                  >
                    {visible ? <RiEyeOffLine /> : <RiEyeLine />}
                  </button>
                </span>
              </label>
              <button className="access-primary" type="submit">
                Sign in <RiArrowRightLine size={19} />
              </button>
              {notice && (
                <p className="access-notice" role="status">
                  {notice}
                </p>
              )}
            </form>
            <div className="login-help">
              Need access?{" "}
              <Link to="/contact">
                Request a demo <RiArrowRightLine />
              </Link>
            </div>
          </section>
          <aside className="login-visual">
            <div className="login-brand-art" aria-hidden="true">
              <img src={brandLogo} alt="" />
            </div>
            <div className="login-visual-copy">
              <p className="access-kicker">Commons</p>
              <h2>
                Technology built
                <br />
                for people.
              </h2>{" "}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
