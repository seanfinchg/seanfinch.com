import type React from "react";

const REPO = "https://github.com/seanfinchg/seanfinch.com";
const build = __BUILD_INFO__;
const shortSha = build.commit?.slice(0, 7);

// "v2026.12.3 · a1b2c3d · prod", so it's clear which commit and branch are deployed.
const BuildStamp: React.FC = () => (
  <p
    className="font-monospace text-[10px] text-muted-foreground opacity-50"
    title={`Built ${build.builtAt}`}
  >
    {build.version && <span>v{build.version} · </span>}
    {shortSha && (
      <>
        <a
          className="hover:text-sky-500 dark:hover:text-sky-400"
          href={`${REPO}/commit/${build.commit}`}
          title={`Built from ${build.label} at ${build.commit}`}
        >
          {shortSha}
        </a>
        {" · "}
      </>
    )}
    <span>{build.label} · </span>
    <a className="hover:text-sky-500 dark:hover:text-sky-400" href={REPO}>
      Source
    </a>
  </p>
);

const Footer: React.FC = () => (
  <footer
    className="w-full border-t border-slate-200/60 dark:border-white/[0.07]
    bg-white/60 dark:bg-neutral-900/70 backdrop-blur-md py-4 px-6"
  >
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
      <a
        href="https://seanfinch.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-monospace text-xs text-muted-foreground hover:text-sky-500 dark:hover:text-sky-400
          transition-colors"
      >
        ❯ seanfinch.com
      </a>
      <p className="font-monospace text-xs text-muted-foreground">
        © {new Date().getFullYear()} Sean Finch · Orange County, CA
      </p>
      <div className="flex flex-col items-center md:items-end gap-0.5">
        <p className="font-monospace text-[10px] text-muted-foreground opacity-50">
          React · TypeScript · Tailwind CSS
        </p>
        <BuildStamp />
      </div>
    </div>
  </footer>
);

export default Footer;
