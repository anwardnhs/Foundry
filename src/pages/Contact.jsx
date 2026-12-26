import { useState } from "react";
import { Link } from "react-router-dom";
import { RiArrowRightLine, RiArrowRightUpLine, RiCheckLine } from "react-icons/ri";
import "./AccessPages.css";

export default function Contact() {
  const [request, setRequest] = useState(null);
  function prepareRequest(event) {
    event.preventDefault();
    setRequest(Object.fromEntries(new FormData(event.currentTarget)));
  }
  function downloadRequest() {
    const body = Object.entries(request).map(([key, value]) => key + ": " + value).join("\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "commons-demo-request.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <main className="commons-access demo-page">
      <div className="access-wrap">
        <div className="demo-intro">
          <p className="access-kicker">Commons · Contact</p>
          <h1>Request a demo</h1>
          <p>See how Commons can support your organisation. Tell us a little about your team and what you’d like to explore.</p>
        </div>
        <div className="demo-layout">
          <section className="access-panel" aria-label="Demo request">
            {request ? (
              <div className="request-done" role="status">
                <span className="access-icon"><RiCheckLine size={24} /></span>
                <h2>Your request is ready</h2>
                <p>Download a copy of your details to share with the Commons team. This form does not send requests yet.</p>
                <div className="access-actions">
                  <button className="access-primary" onClick={downloadRequest}>Download request <RiArrowRightLine /></button>
                  <button className="access-secondary" onClick={() => setRequest(null)}>Start again</button>
                </div>
              </div>
            ) : (
              <form onSubmit={prepareRequest} className="access-form">
                <div className="form-heading"><h2>Your details</h2><p>All fields are required unless marked optional.</p></div>
                <div className="access-fields">
                  <label>Full name<input name="Name" autoComplete="name" placeholder="Your full name" required /></label>
                  <label>Organisation<input name="Organisation" autoComplete="organization" placeholder="Company name" required /></label>
                </div>
                <label>Work email<input name="Email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
                <label>Area of interest<select name="Interest" defaultValue="" required>
                  <option value="" disabled>Select an area</option>
                  <option>Enterprise demo</option><option>Cloud infrastructure</option><option>Data and analytics</option><option>Partnerships</option><option>Other enquiry</option>
                </select></label>
                <label>What would you like to discuss? <span className="optional">Optional</span><textarea name="Details" rows={4} placeholder="Share a little about your goals" /></label>
                <button className="access-primary" type="submit">Prepare request <RiArrowRightLine size={19} /></button>
              </form>
            )}
          </section>
          <aside className="demo-aside">
            <p className="access-kicker">The conversation</p>
            <h2>What to expect</h2>
            <ol>
              <li><span>01</span><div><strong>Your priorities</strong><p>Share the challenges and opportunities your team is exploring.</p></div></li>
              <li><span>02</span><div><strong>A tailored walkthrough</strong><p>Identify the Commons capabilities most relevant to your organisation.</p></div></li>
              <li><span>03</span><div><strong>Next steps</strong><p>Discuss the right path for evaluation and implementation.</p></div></li>
            </ol>
            <Link className="access-text-link" to="/login">Already have an account? Sign in <RiArrowRightUpLine /></Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

