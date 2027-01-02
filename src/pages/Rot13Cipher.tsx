import type React from "react";
import SelfInverseCipher from "@/components/cipher/SelfInverseCipher";
import { rot13 } from "@/lib/ciphers";

const Rot13Cipher: React.FC = () => (
  <SelfInverseCipher
    title="ROT13"
    heading="ROT13"
    description="Encode and decode text with ROT13, a Caesar shift of 13."
    transform={rot13}
    about={[
      "ROT13 shifts every letter 13 places: A becomes N, B becomes O, and it wraps around at Z. The alphabet has 26 letters, so applying it twice gives back the original.",
      "It became popular on Usenet in the 1980s for hiding spoilers, punchlines and puzzle answers, and it is still a running joke among programmers.",
      "The shift is fixed and everyone knows it, so it hides text from a glance, not from anyone trying to read it.",
    ]}
  />
);

export default Rot13Cipher;
