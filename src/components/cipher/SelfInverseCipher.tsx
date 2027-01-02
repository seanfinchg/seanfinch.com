import type React from "react";
import { useState } from "react";
import type { CipherOptions } from "@/lib/ciphers";
import CipherPage from "./CipherPage";
import { Card, CardContent, CardHeader, CardTitle, CaseOptions, MessageInput, Output } from "./ui";

interface SelfInverseCipherProps {
  title: string;
  heading: string;
  description: string;
  about: string[];
  transform: (text: string, options: CipherOptions) => string;
}

/** Atbash and ROT13: one operation both encodes and decodes, so there is a single output. */
const SelfInverseCipher: React.FC<SelfInverseCipherProps> = ({ transform, ...page }) => {
  const [text, setText] = useState("");
  const [options, setOptions] = useState<CipherOptions>({ keepCase: true, keepPunctuation: true });
  const result = transform(text, options);

  return (
    <CipherPage {...page}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Input</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <MessageInput label="Text to transform" value={text} onChange={setText} />
            <CaseOptions value={options} onChange={setOptions} />
          </CardContent>
        </Card>
        <div className="lg:col-span-2">
          <Output
            title="Transformed text"
            text={result}
            show={text !== ""}
            empty="Enter text to see the transformed result"
          />
        </div>
      </div>
    </CipherPage>
  );
};

export default SelfInverseCipher;
