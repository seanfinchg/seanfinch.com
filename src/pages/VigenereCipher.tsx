import type React from "react";
import { useState } from "react";
import CipherPage from "@/components/cipher/CipherPage";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CaseOptions,
  fieldClass,
  labelClass,
  MessageInput,
  Output,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
} from "@/components/cipher/ui";
import { vigenere, type CipherOptions } from "@/lib/ciphers";

const VigenereCipher: React.FC = () => {
  const [text, setText] = useState("");
  const [keyword, setKeyword] = useState("KEY");
  const [options, setOptions] = useState<CipherOptions>({ keepCase: true, keepPunctuation: true });

  return (
    <CipherPage
      title="Vigenère Cipher"
      heading="Vigenère cipher"
      description="Encode and decode text with the Vigenère cipher and a repeating keyword."
      about={[
        "Each letter is shifted by the matching letter of the keyword (A shifts by 0, B by 1, up to Z by 25), and the keyword repeats for the length of the message. Unlike Caesar, the shift changes from letter to letter.",
        "Giovan Battista Bellaso described it in 1553; it was later credited to Blaise de Vigenère. It was called le chiffre indéchiffrable for about 300 years, until Babbage and Kasiski broke it in the 1800s.",
        "Kasiski examination and frequency analysis still break it, and short or reused keywords make that easier.",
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
              <label htmlFor="keyword" className={labelClass}>
                Keyword
              </label>
              <input
                id="keyword"
                type="text"
                placeholder="Enter a keyword..."
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                }}
                className={`${fieldClass} h-10 font-mono uppercase`}
              />
              <p className="text-xs text-muted-foreground">
                Non-letter characters are ignored; the keyword repeats to match the length of your
                text.
              </p>
            </div>
            <CaseOptions value={options} onChange={setOptions} />
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <Tabs initial="encode">
            <TabsList className="grid w-full grid-cols-2">
              <Tab value="encode">Encode</Tab>
              <Tab value="decode">Decode</Tab>
            </TabsList>
            <TabPanel value="encode">
              <Output
                title="Encoded text"
                text={vigenere(text, keyword, false, options)}
                show={text !== ""}
                empty="Enter text to see it encoded"
              />
            </TabPanel>
            <TabPanel value="decode">
              <Output
                title="Decoded text"
                text={vigenere(text, keyword, true, options)}
                show={text !== ""}
                empty="Enter encrypted text to see it decoded"
              />
            </TabPanel>
          </Tabs>
        </div>
      </div>
    </CipherPage>
  );
};

export default VigenereCipher;
