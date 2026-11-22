# bangla-slug

Turn Bangla (Bengali) text into clean, readable URL slugs.

```ts
import slugify from "bangla-slug";

slugify("আমার সোনার বাংলা");
// "amar-sonar-bangla"
```

- Zero dependencies, ~2 KB
- TypeScript types included
- ESM and CommonJS
- Works in Node, browsers, Next.js, Express, anywhere

## Install

```bash
npm i bangla-slug
```

## Usage

```ts
import slugify, { transliterate } from "bangla-slug";

slugify("বাংলাদেশের ইতিহাস");                 // "bangladesher-itihas"
slugify("Next.js শেখার ১০ টি কথা!");          // "next-js-shekhar-10-ti-kotha"
slugify("আমার বাংলা", { separator: "_" });    // "amar_bangla"
slugify("আমার সোনার বাংলা", { maxLength: 5 }); // "amar"
slugify("🎉", { fallback: "post" });          // "post"

transliterate("ঢাকা");                        // "dhaka"
```

CommonJS:

```js
const { slugify } = require("bangla-slug");
```

### Example: blog post slug (Next.js / Express)

```ts
const slug = slugify(post.title, { maxLength: 60, fallback: `post-${Date.now()}` });
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `separator` | `string` | `"-"` | Word separator |
| `lowercase` | `boolean` | `true` | Lowercase the result |
| `maxLength` | `number` | none | Max length; never ends on a separator |
| `fallback` | `string` | `""` | Returned when nothing usable is left |
| `replacements` | `Record<string,string>` | none | Custom words, applied before transliteration |

### Fixing names with `replacements`

Romanization of Bangla spelling is not always how a word is written in English.
Override any word you care about:

```ts
slugify("টাকা পাঠান", { replacements: { টাকা: "taka" } });
// "taka-pathan"
```

## How it works

Each Bangla letter is mapped to Latin letters. The inherent vowel "o" is added inside
a word and dropped at the end of a word (`আমার` → `amar`, `কলম` → `kolom`).
Bangla digits become `0-9`. Conjuncts such as `ক্ষ` and `জ্ঞ` have special handling.

## Known limitations

Bangla pronunciation cannot be derived from spelling alone, so a few words come out
slightly different from common English spellings (for example `টিপস` becomes `tipos`).
Use the `replacements` option for words that matter, and issues/PRs with examples are welcome.

## License

MIT
