import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SUFFIX = "Sean Finch";
const ORIGIN = "https://seanfinch.com";

function setMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Set the document title and (optionally) the description for a route, keeping
 * the Open Graph / Twitter tags in sync so shared sub-page links read well.
 * `title` is the page name; the "· Sean Finch" suffix is appended automatically.
 * The canonical link and og:url follow the current path; index.html hard-codes
 * the home page, which otherwise told search engines every page was a copy of it.
 */
export function usePageMeta(title: string, description?: string): void {
  const { pathname } = useLocation();
  useEffect(() => {
    const fullTitle = title === SUFFIX ? title : `${title} · ${SUFFIX}`;
    document.title = fullTitle;
    setMeta("property", "og:title", fullTitle);
    setMeta("name", "twitter:title", fullTitle);
    const url = ORIGIN + (pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/");
    setCanonical(url);
    setMeta("property", "og:url", url);
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }
  }, [title, description, pathname]);
}
