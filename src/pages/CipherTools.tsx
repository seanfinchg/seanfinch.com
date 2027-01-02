import type React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

const tools = [
  {
    name: "Caesar Cipher",
    path: "/projects/cipher-tools/caesar",
    description:
      "Shift every letter by a fixed amount. Pick the shift, or brute-force all 25 to crack a message.",
  },
  {
    name: "Vigenère Cipher",
    path: "/projects/cipher-tools/vigenere",
    description: "Shift each letter by the matching letter of a repeating keyword.",
  },
  {
    name: "Atbash Cipher",
    path: "/projects/cipher-tools/atbash",
    description: "Swap each letter for its mirror in the alphabet: A ↔ Z, B ↔ Y, and so on.",
  },
  {
    name: "ROT13",
    path: "/projects/cipher-tools/rot13",
    description: "A Caesar shift of 13, the usual way to hide spoilers and puzzle answers online.",
  },
];

const CipherTools: React.FC = () => {
  usePageMeta(
    "Cipher Tools",
    "Classical cipher tools: Caesar, Vigenère, Atbash and ROT13, running in your browser.",
  );

  return (
    <div className="wrap">
      <Link className="back" to="/projects#cipher-tools">
        ← projects
      </Link>
      <header className="page-head">
        <h1>Cipher Tools</h1>
        <p>Encode, decode and crack four classical ciphers. Everything runs in your browser.</p>
      </header>

      <h2 className="section-title">Tools</h2>
      <ol className="roles">
        {tools.map((tool) => (
          <li key={tool.name} className="role">
            <p className="role-when">
              <Link to={tool.path}>open →</Link>
            </p>
            <div>
              <h3 className="role-title">
                <Link to={tool.path}>{tool.name}</Link>
              </h3>
              <p>{tool.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="section-title">Not for real secrets</h2>
      <p className="prose">
        These ciphers were used for secret messages for centuries, and all of them can be broken by
        hand today. They are here because they are fun to play with. For anything that matters, use
        modern encryption such as AES.
      </p>
    </div>
  );
};

export default CipherTools;
