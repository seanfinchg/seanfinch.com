import type React from "react";
import { Shortcuts } from "./Shortcuts";

const REPO = "https://github.com/seanfinchg/seanfinch.com";
const build = __BUILD_INFO__;
const shortSha = build.commit?.slice(0, 7);

// "v2026.12.3 · a1b2c3d · prod · source", so it's clear which commit and branch are deployed.
const Footer: React.FC = () => (
  <div className="wrap">
    <footer className="site-footer">
      <Shortcuts />
      <span>© {new Date().getFullYear()} Sean Finch · Orange County, CA</span>
      <span title={`Built ${build.builtAt}`}>
        {build.version && <>v{build.version} · </>}
        {shortSha && (
          <>
            <a href={`${REPO}/commit/${build.commit}`} title={`Built from ${build.label}`}>
              {shortSha}
            </a>
            {" · "}
          </>
        )}
        {build.label} · <a href={REPO}>source</a>
      </span>
    </footer>
  </div>
);

export default Footer;
