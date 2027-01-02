import type React from "react";
import { usePageMeta } from "../hooks/usePageMeta";

const Contact: React.FC = () => {
  usePageMeta("Contact", "Get in touch with Sean Finch.");

  // Built at click time so the address never sits in the DOM for scrapers.
  const openEmail = (): void => {
    const addr = ["contact", "seanfinch", "com"].join("@").replace("@seanfinch@", "@seanfinch.");
    window.location.href = "mailto:" + addr;
  };

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Contact</h1>
        <p>Email or LinkedIn, I check both.</p>
      </header>

      <div className="contact">
        <button type="button" className="button" onClick={openEmail}>
          <span>Email</span>
          contact [at] seanfinch [dot] com
        </button>
        <a className="button" href="https://www.linkedin.com/in/sean-finch-g">
          <span>LinkedIn</span>
          linkedin.com/in/sean-finch-g
        </a>
      </div>
    </div>
  );
};

export default Contact;
