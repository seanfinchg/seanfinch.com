import type React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

const NotFound: React.FC = () => {
  usePageMeta("Page not found");

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Page not found</h1>
        <p>There's nothing at this address.</p>
      </header>
      <Link className="back" to="/">
        ← Back to the home page
      </Link>
    </div>
  );
};

export default NotFound;
