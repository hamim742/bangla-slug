import { describe, expect, it } from "vitest";
import slugify, { transliterate } from "../src";

describe("transliterate", () => {
  it.each([
    ["আমার", "amar"],
    ["সোনার", "sonar"],
    ["বাংলা", "bangla"],
    ["বাংলাদেশ", "bangladesh"],
    ["ঢাকা", "dhaka"],
    ["বই", "boi"],
    ["কলম", "kolom"],
    ["শিক্ষক", "shikkhok"],
    ["ক্ষমা", "kkhoma"],
    ["বিজ্ঞান", "bigyan"],
    ["চাঁদ", "chad"],
    ["১২৩", "123"],
  ])("%s -> %s", (bn, en) => expect(transliterate(bn)).toBe(en));
});

describe("slugify", () => {
  it("basic Bangla title", () => {
    expect(slugify("আমার সোনার বাংলা")).toBe("amar-sonar-bangla");
  });
  it("mixed Bangla + English + digits", () => {
    expect(slugify("Next.js শেখার ১০ টি কথা!")).toBe("next-js-shekhar-10-ti-kotha");
  });
  it("custom separator and case", () => {
    expect(slugify("আমার বাংলা", { separator: "_" })).toBe("amar_bangla");
    expect(slugify("Hello World", { lowercase: false })).toBe("Hello-World");
  });
  it("maxLength never ends with separator", () => {
    expect(slugify("আমার সোনার বাংলা", { maxLength: 5 })).toBe("amar");
  });
  it("replacements override words", () => {
    expect(slugify("ঢাকা শহর", { replacements: { ঢাকা: "Dhaka" } })).toBe("dhaka-shohor");
  });
  it("fallback for unusable input", () => {
    expect(slugify("🎉🎉", { fallback: "post" })).toBe("post");
    expect(slugify("")).toBe("");
  });
  it("strips accents and apostrophes", () => {
    expect(slugify("Café don't")).toBe("cafe-dont");
  });
  it("collapses punctuation and trims", () => {
    expect(slugify("  --আমার,,, বাংলা--  ")).toBe("amar-bangla");
  });
});
