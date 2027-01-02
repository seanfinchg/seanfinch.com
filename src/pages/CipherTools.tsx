import type React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/themeContext";
import { getThemeClasses } from "../utils/themeUtils";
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
  const { theme } = useTheme();

  usePageMeta(
    "Cipher Tools",
    "Classical cipher tools: Caesar, Vigenère, Atbash and ROT13, running in your browser.",
  );

  return (
    <div className={`flex justify-center min-h-screen ${getThemeClasses(theme)}`}>
      <div className="w-full max-w-6xl mx-4 md:mx-8 py-16">
        <div className="mb-8">
          <Link
            to="/projects"
            className="text-blue-500 hover:text-blue-600 font-monospace text-lg transition-all flex w-fit items-center gap-2"
          >
            ← Back to Projects
          </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-jost">Cipher Tools</h1>
          <p className="text-lg font-raleway max-w-2xl mx-auto">
            Encode, decode and crack four classical ciphers. Everything runs in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className={`p-6 rounded-lg shadow-lg border-2 transition-all ${
                theme === "light"
                  ? "border-gray-300 bg-white hover:border-indigo-500"
                  : "border-gray-700 bg-gray-800 hover:border-indigo-400"
              }`}
            >
              <h2 className="text-2xl font-bold font-jost mb-3">{tool.name}</h2>
              <p className="mb-4 font-raleway text-sm">{tool.description}</p>
              <Link
                to={tool.path}
                className={`inline-block px-6 py-2 font-medium rounded-lg transition-colors ${
                  theme === "light"
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-indigo-500 text-white hover:bg-indigo-600"
                }`}
              >
                Open {tool.name}
              </Link>
            </div>
          ))}
        </div>

        <div
          className={`mt-12 p-6 rounded-lg border-2 ${
            theme === "light" ? "bg-blue-50 border-blue-200" : "bg-blue-900/20 border-blue-700"
          }`}
        >
          <h3 className="text-xl font-bold mb-3 font-jost">Not for real secrets</h3>
          <p className="font-raleway">
            These ciphers were used for secret messages for centuries, and all of them can be broken
            by hand today. They are here because they are fun to play with. For anything that
            matters, use modern encryption such as AES.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CipherTools;
