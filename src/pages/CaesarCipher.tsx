import type React from "react";
import { useState } from "react";
import CipherPage from "@/components/cipher/CipherPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CaseOptions,
  CopyButton,
  fieldClass,
  labelClass,
  MessageInput,
  Output,
  Placeholder,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
} from "@/components/cipher/ui";
import { caesar, caesarBruteForce, type CipherOptions } from "@/lib/ciphers";

const CaesarCipher: React.FC = () => {
  const [text, setText] = useState("");
  const [shift, setShift] = useState(3);
  const [options, setOptions] = useState<CipherOptions>({ keepCase: true, keepPunctuation: true });

  return (
    <CipherPage
      title="Caesar Cipher"
      heading="Caesar cipher"
      description="Encode and decode text with the Caesar cipher, or try every shift to crack it."
      about={[
        "The Caesar cipher shifts each letter a fixed number of places. With a shift of 3, A becomes D and B becomes E, wrapping around so that X becomes A. ROT13 is the same cipher with a shift of 13.",
        "It is named after Julius Caesar, who used it for military messages, and it is one of the oldest ciphers we know of.",
        "There are only 25 possible shifts, so the Brute force tab cracks any message in one go. Frequency analysis works too.",
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Input</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <MessageInput label="Text to encode or decode" value={text} onChange={setText} />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="shift" className={labelClass}>
                  Shift
                </label>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {shift}
                </span>
              </div>
              <input
                id="shift"
                type="range"
                min={1}
                max={25}
                step={1}
                value={shift}
                onChange={(e) => {
                  setShift(parseInt(e.target.value));
                }}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-indigo-600"
              />
              <input
                type="number"
                aria-label="Shift amount"
                min={1}
                max={25}
                value={shift}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  if (value >= 1 && value <= 25) setShift(value);
                }}
                className={`${fieldClass} h-10`}
              />
            </div>
            <CaseOptions value={options} onChange={setOptions} />
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <Tabs initial="encode">
            <TabsList className="grid w-full grid-cols-3">
              <Tab value="encode">Encode</Tab>
              <Tab value="decode">Decode</Tab>
              <Tab value="brute">Brute force</Tab>
            </TabsList>
            <TabPanel value="encode">
              <Output
                title="Encoded text"
                text={caesar(text, shift, options)}
                show={text !== ""}
                empty="Enter text to see it encoded"
              />
            </TabPanel>
            <TabPanel value="decode">
              <Output
                title="Decoded text"
                text={caesar(text, -shift, options)}
                show={text !== ""}
                empty="Enter text to see it decoded"
              />
            </TabPanel>
            <TabPanel value="brute">
              <Card>
                <CardHeader>
                  <CardTitle>Every shift</CardTitle>
                  <p className="text-sm text-muted-foreground">All 25 decodings, one per shift</p>
                </CardHeader>
                <CardContent>
                  {text ? (
                    <div className="max-h-[600px] space-y-3 overflow-y-auto">
                      {caesarBruteForce(text, options).map(({ shift: n, result }) => (
                        <div
                          key={n}
                          className="flex items-start gap-3 rounded-lg border bg-gray-50 p-3 dark:bg-gray-900"
                        >
                          <div className="flex min-w-[60px] flex-col items-center">
                            <span className="text-xs font-medium text-muted-foreground">Shift</span>
                            <span className="text-lg font-bold text-rose-600 dark:text-rose-400">
                              {n}
                            </span>
                          </div>
                          <pre className="flex-1 whitespace-pre-wrap break-words font-mono text-sm">
                            {result}
                          </pre>
                          <CopyButton text={result} label={`Copy shift ${String(n)}`} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Placeholder>Enter encrypted text to see every decoding</Placeholder>
                  )}
                </CardContent>
              </Card>
            </TabPanel>
          </Tabs>
        </div>
      </div>
    </CipherPage>
  );
};

export default CaesarCipher;
