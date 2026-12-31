import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RiArrowLeftLine, RiArrowRightLine, RiCheckLine } from "react-icons/ri";
import { jobs } from "@/data/jobs";
import "./AccessPages.css";

export default function CareersApply() {
  const [params] = useSearchParams();
  const preselected = jobs.find((job) => String(job.id) === params.get("role"));
  const [application, setApplication] = useState(null);

  function prepareApplication(event) {
    event.preventDefault();
    setApplication(Object.fromEntries(new FormData(event.currentTarget)));
  }
  function downloadApplication() {
    const body = Object.entries(application)
      .map(([key, value]) => key + ": " + value)
      .join("\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "commons-application.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  const mailSubject = encodeURIComponent(
    "Application: " + (application?.Role || preselected?.title || "Commons role"),
  );

  return (
    <main className="commons-access demo-page">
      <div className="access-wrap">
        <Link className="access-text-link" to="/careers">
          <RiArrowLeftLine /> Back to careers
        </Link>
        <div className="demo-intro article-kicker">
          <p className="access-kicker">Commons · Careers</p>
          <h1>{preselected ? "Apply for " + preselected.title : "Apply to Commons"}</h1>
          <p>
            {preselected
              ? preselected.department + " · " + preselected.location + " · " + preselected.type + ". "
              : ""}
            Tell us about yourself and the work you would like to do here.
          </p>
        </div>
        <div className="demo-layout">
          <section className="access-panel" aria-label="Application">
            {application ? (
              <div className="request-done" role="status">
                <span className="access-icon">
                  <RiCheckLine size={24} />
                </span>
                <h2>Your application is ready</h2>
                <p>
                  This form does not send applications yet. Download a copy, then
                  email it with your CV to careers@commons.example so our team
                  can review it.
                </p>
                <div className="access-actions">
                  <button className="access-primary" onClick={downloadApplication}>
                    Download application <RiArrowRightLine />
                  </button>
                  <a
                    className="access-secondary"
                    href={"mailto:careers@commons.example?subject=" + mailSubject}
                  >
                    Email careers team
                  </a>
                  <button className="access-secondary" onClick={() => setApplication(null)}>
                    Start again
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={prepareApplication} className="access-form">
                <div className="form-heading">
                  <h2>Your application</h2>
                  <p>All fields are required unless marked optional.</p>
                </div>
                <label>
                  Role
                  <select name="Role" defaultValue={preselected?.title || ""} required>
                    <option value="" disabled>
                      Select a role
                    </option>
                    {jobs.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title} ({job.location})
                      </option>
                    ))}
                    <option>General application</option>
                  </select>
                </label>
                <div className="access-fields">
                  <label>
                    Full name
                    <input name="Name" autoComplete="name" placeholder="Your full name" required />
                  </label>
                  <label>
                    Email
                    <input name="Email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </label>
                </div>
                <label>
                  Current location
                  <input name="Location" autoComplete="address-level2" placeholder="City, country" required />
                </label>
                <label>
                  Why Commons, and why this role?
                  <textarea name="Statement" rows={5} placeholder="Share a little about your experience and what you would bring" required />
                </label>
                <label>
                  Link to CV or portfolio <span className="optional">Optional</span>
                  <input name="Link" type="url" placeholder="https://example.com/your-cv" />
                </label>
                <button className="access-primary" type="submit">
                  Prepare application <RiArrowRightLine size={19} />
                </button>
              </form>
            )}
          </section>
          <aside className="demo-aside">
            <p className="access-kicker">What happens next</p>
            <h2>A clear process</h2>
            <ol>
              <li>
                <span>01</span>
                <div>
                  <strong>Prepare your application</strong>
                  <p>Complete the form and download a copy of your details.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Email it with your CV</strong>
                  <p>Send both to careers@commons.example. Nothing is submitted from this page.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Hear from our team</strong>
                  <p>If there is a good fit, we will be in touch about next steps.</p>
                </div>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </main>
  );
}
