import type React from "react";
import SelfInverseCipher from "@/components/cipher/SelfInverseCipher";
import { atbash } from "@/lib/ciphers";

const AtbashCipher: React.FC = () => (
  <SelfInverseCipher
    title="Atbash Cipher"
    heading="Atbash cipher"
    description="Encode and decode text with the Atbash cipher, which reverses the alphabet."
    transform={atbash}
    about={[
      "Atbash swaps each letter for its mirror in the alphabet: A becomes Z, B becomes Y, and so on. There is no key, and running it twice gives back the original text.",
      "It is one of the oldest known substitution ciphers. It was first used with the Hebrew alphabet and appears in the Book of Jeremiah.",
      "With no key at all it offers no security, and frequency analysis breaks it anyway.",
    ]}
  />
);

export default AtbashCipher;
