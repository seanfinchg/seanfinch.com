import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { atbash, caesar, caesarBruteForce, rot13, vigenere } from "../src/lib/ciphers.ts";

const keep = { keepCase: true, keepPunctuation: true };

describe("ciphers", () => {
  it("caesar shifts letters and wraps at Z", () => {
    assert.equal(caesar("Hello, World! xyz", 3, keep), "Khoor, Zruog! abc");
    assert.equal(caesar("Khoor, Zruog! abc", -3, keep), "Hello, World! xyz");
  });

  it("rot13 and atbash undo themselves", () => {
    assert.equal(rot13("Why did the chicken?", keep), "Jul qvq gur puvpxra?");
    assert.equal(atbash("Abc Xyz", keep), "Zyx Cba");
    assert.equal(rot13(rot13("Round trip.", keep), keep), "Round trip.");
  });

  it("vigenere matches the textbook example and skips non-letters in the key", () => {
    assert.equal(vigenere("ATTACK AT DAWN", "LEMON", false, keep), "LXFOPV EF RNHR");
    assert.equal(vigenere("LXFOPV EF RNHR", "le-mon", true, keep), "ATTACK AT DAWN");
    assert.equal(vigenere("untouched", "123", false, keep), "untouched");
  });

  it("applies the case and punctuation options", () => {
    const opts = { keepCase: false, keepPunctuation: false };
    assert.equal(caesar("Hi, Bob!", 1, opts), "ijcpc");
    assert.equal(atbash("A-b", { keepCase: true, keepPunctuation: false }), "Zy");
  });

  it("brute force lists shifts 1 to 25", () => {
    const all = caesarBruteForce("Khoor", keep);
    assert.equal(all.length, 25);
    assert.deepEqual(all[2], { shift: 3, result: "Hello" });
  });
});
