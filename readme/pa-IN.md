<p align="center">
  <a href="https://lingo.dev">
    <img src="https://raw.githubusercontent.com/lingodotdev/lingo.dev/main/content/banner.png" width="100%" alt="Lingo.dev — ਸਥਾਨਕੀਕਰਨ ਇੰਜੀਨੀਅਰਿੰਗ ਪਲੇਟਫਾਰਮ" />
  </a>
</p>

<p align="center">
  <strong>Lingo.dev ਸਥਾਨਕੀਕਰਨ ਇੰਜੀਨੀਅਰਿੰਗ ਲਈ ਪਲੇਟਫਾਰਮ ਹੈ: ਅਨੁਵਾਦ ਦੀ ਗੁਣਵੱਤਾ ਮਾਪਣ, LLMs ਨਾਲ ਅਨੁਵਾਦ ਕਰਨ ਅਤੇ ਮੂਲ-ਭਾਸ਼ੀ ਬੋਲਣ ਵਾਲਿਆਂ ਤੋਂ ਪ੍ਰੂਫਰੀਡ ਕਰਵਾਉਣ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਤਰੀਕਾ।</strong>
</p>

<p align="center">
  <a href="https://lingo.dev/en/docs">ਦਸਤਾਵੇਜ਼</a> •
  <a href="https://lingo.dev">ਪਲੇਟਫਾਰਮ</a> •
  <a href="https://lingo.dev/go/discord">Discord</a>
</p>

<p align="center">
  <a href="https://lingo.dev/en"><img src="https://img.shields.io/badge/Product%20Hunt-%231%20DevTool%20of%20the%20Month-orange?logo=producthunt&style=flat-square" alt="Product Hunt ਦਾ ਮਹੀਨੇ ਦਾ #1 DevTool" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/blob/main/LICENSE.md"><img src="https://img.shields.io/github/license/lingodotdev/lingo.dev" alt="ਲਾਇਸੈਂਸ" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/commits/main"><img src="https://img.shields.io/github/last-commit/lingodotdev/lingo.dev" alt="ਆਖਰੀ ਕਮਿਟ" /></a>
</p>

> [!WARNING]
> `lingo.dev` ਐੱਨਪੀਐੱਮ ਪੈਕੇਜ ਦੀ ਵਰਤੋਂ ਦੀ ਹੁਣ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ ਅਤੇ ਇਸ ਦੀ ਥਾਂ `@lingo.dev/cli` ਨੇ ਲੈ ਲਈ ਹੈ। ਇਸ ਪੈਕੇਜ ਲਈ ਸਹਾਇਤਾ 29 ਜਨਵਰੀ 2027 ਨੂੰ ਖ਼ਤਮ ਹੋ ਜਾਵੇਗੀ, ਜਦੋਂ ਇਸ ਵੱਲੋਂ ਵਰਤੀ ਜਾਂਦੀ V1 API ਬੰਦ ਕਰ ਦਿੱਤੀ ਜਾਵੇਗੀ।
> ਨਵੇਂ ਸੰਸਕਰਣ ’ਤੇ ਜਾਣ ਲਈ ਇਸ ਮਾਰਗਦਰਸ਼ਿਕਾ ਦੀ ਪਾਲਣਾ ਕਰੋ: https://lingo.dev/en/docs/cli/migrate-from-v0

---

## ਟੀਮਾਂ Lingo.dev 'ਤੇ ਸਥਾਨਕੀਕਰਨ ਇੰਜਨ ਬਣਾਉਂਦੀਆਂ ਹਨ

ਇੱਕ [ਸਥਾਨਕੀਕਰਨ ਇੰਜਨ](https://lingo.dev/en/docs/platform/engines) ਇੱਕ ਸਟੇਟਫੁਲ ਅਨੁਵਾਦ API ਹੈ, ਜਿਸਨੂੰ ਤੁਹਾਡੀ ਟੀਮ ਸੰਰਚਿਤ ਕਰਦੀ ਹੈ ਅਤੇ Lingo.dev ਚਲਾਉਂਦਾ ਹੈ। ਹਰ ਉਤਪਾਦ, ਹਰ ਸਮੱਗਰੀ ਕਿਸਮ ਜਾਂ ਹਰ ਬ੍ਰਾਂਡ ਲਈ ਵੱਖਰਾ ਇੰਜਨ ਬਣਾਓ। ਇੰਜਨ ਰਾਹੀਂ ਜਾਣ ਵਾਲੀ ਹਰ ਬੇਨਤੀ ਉਸ ਵਿੱਚ ਕੀਤੀ ਤੁਹਾਡੀ ਹਰ ਸੰਰਚਨਾ ਨੂੰ ਤਰਜੀਹ ਦੇ ਇੱਕ ਨਿਰਧਾਰਿਤ ਕ੍ਰਮ ਵਿੱਚ ਲਾਗੂ ਕਰਦੀ ਹੈ:

| ਪਰਤ | ਤੁਸੀਂ ਕੀ ਸੰਰਚਿਤ ਕਰਦੇ ਹੋ | ਦਸਤਾਵੇਜ਼ਾਂ ਵਿੱਚੋਂ |
| --- | --- | --- |
| [LLM ਮਾਡਲ](https://lingo.dev/en/docs/platform/llm-models) | ਹਰ ਭਾਸ਼ਾ ਜੋੜੇ ਨੂੰ ਕਿਹੜਾ ਮਾਡਲ ਸੰਭਾਲੇਗਾ, ਰੈਂਕ ਕੀਤੇ fallback ਸਮੇਤ | 400+ ਮਾਡਲ; ਜਵਾਬ ਵਿੱਚ ਚੱਲੇ ਮਾਡਲ ਦਾ ਨਾਮ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ |
| [ਬ੍ਰਾਂਡ ਦੀ ਆਵਾਜ਼](https://lingo.dev/en/docs/platform/brand-voices) | ਤੁਹਾਡਾ ਉਤਪਾਦ ਹਰ ਭਾਸ਼ਾ ਵਿੱਚ ਕਿਵੇਂ ਬੋਲਦਾ ਹੈ, ਹਰ ਲੋਕੇਲ ਲਈ ਇੱਕ ਲਿਖਤ | ਹਰ ਬਾਜ਼ਾਰ ਲਈ ਲਹਿਜ਼ਾ ਅਤੇ ਔਪਚਾਰਿਕਤਾ |
| [ਨਿਯਮ](https://lingo.dev/en/docs/platform/rules) | ਉਹ ਭਾਸ਼ਾਈ ਰਿਵਾਜ ਜੋ ਇੱਕ ਆਮ ਮਾਡਲ ਤੋਂ ਛੁੱਟ ਜਾਂਦੇ ਹਨ | ਸਪੇਨੀ ਵਿੱਚ ਵਿਸ਼ੇਸ਼ਣ ਦੀ ਸਥਿਤੀ, ਪ੍ਰਤੀਸ਼ਤ ਨਿਸ਼ਾਨ ਤੋਂ ਪਹਿਲਾਂ ਖਾਲੀ ਥਾਂ |
| [ਸ਼ਬਦਾਵਲੀ](https://lingo.dev/en/docs/platform/glossaries) | ਹਰ ਲੋਕੇਲ ਲਈ ਅਰਥ ਦੇ ਆਧਾਰ 'ਤੇ ਮਿਲਾਏ ਗਏ ਸਟੀਕ ਸ਼ਬਦੀ ਨਕਸ਼ੇ | "911" ਯੂਰਪੀ ਬਾਜ਼ਾਰਾਂ ਲਈ "112" ਬਣ ਜਾਂਦਾ ਹੈ; ਉਤਪਾਦਾਂ ਦੇ ਨਾਮ ਜਿਵੇਂ ਦੇ ਤਿਵੇਂ ਰਹਿੰਦੇ ਹਨ |
| [AI ਸਮੀਖਿਆਕਾਰ](https://lingo.dev/en/docs/platform/ai-reviewers) | ਹਰ ਅਨੁਵਾਦ ਤੋਂ ਬਾਅਦ ਚੱਲਣ ਵਾਲੀ ਸਕੋਰਿੰਗ | GEMBA ਸਕੋਰ, BERTScore, ਸ਼ਬਦਾਵਲੀ ਅਨੁਸਾਰਤਾ |

ਸ਼ਬਦਾਵਲੀਆਂ, ਨਿਯਮ-ਸੈੱਟ ਅਤੇ ਬ੍ਰਾਂਡ ਦੀਆਂ ਆਵਾਜ਼ਾਂ ਤੁਹਾਡੀ ਸੰਸਥਾ ਦੀਆਂ ਹੁੰਦੀਆਂ ਹਨ, ਅਤੇ ਇੰਜਨ ਉਨ੍ਹਾਂ ਨੂੰ ਜੋੜ ਕੇ ਲਾਗੂ ਕਰਦਾ ਹੈ। ਇੱਕ ਸ਼ਬਦਾਵਲੀ ਪੰਜ ਇੰਜਨਾਂ ਨੂੰ ਸੰਭਾਲ ਸਕਦੀ ਹੈ, ਅਤੇ ਇੱਕ ਸੋਧ ਸਾਰੇ ਪੰਜਾਂ ਤੱਕ ਪਹੁੰਚ ਜਾਂਦੀ ਹੈ। ਕੋਈ ਤਬਦੀਲੀ ਲਾਈਵ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਉਸਨੂੰ [Playground](https://lingo.dev/en/docs/platform/playground) ਵਿੱਚ ਪਰਖੋ: ਇੱਕ ਇੰਜਨ ਦੀ ਤੁਲਨਾ ਇੱਕ ਕੱਚੇ ਮਾਡਲ ਨਾਲ ਕਰੋ, ਜਾਂ ਦੋ ਇੰਜਨਾਂ ਨੂੰ ਨਾਲ-ਨਾਲ ਵੇਖੋ। ਇੰਜਨ ਪਲੇਟਫਾਰਮ 'ਤੇ ਸੰਰਚਿਤ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਜਿੱਥੇ ਸਥਾਨਕੀਕਰਨ ਟੀਮ ਆਪਣਾ ਸਥਾਨਕੀਕਰਨ ਢਾਂਚਾ ਚਲਾਉਂਦੀ ਹੈ।

## ਕੋਡ ਤੋਂ ਆਪਣੇ ਇੰਜਨਾਂ ਤੱਕ ਪਹੁੰਚੋ

ਕਿਸੇ ਰਿਪੋਜ਼ਿਟਰੀ ਵਿੱਚਲੀ ਸਮੱਗਰੀ ਦਾ ਅਨੁਵਾਦ ਕਰੋ। `lingo push` ਫਾਈਲਾਂ ਨੂੰ `.lingo/config.json` ਵਿੱਚ ਦਰਜ ਇੰਜਨ ਨੂੰ ਭੇਜਦਾ ਹੈ, ਅਤੇ `lingo pull` ਕਿਸੇ ਵੀ ਮਸ਼ੀਨ ਤੋਂ ਅਨੁਵਾਦ ਵਾਪਸ ਲਿਖਦਾ ਹੈ:

```bash
npm install -g @lingo.dev/cli
lingo init && lingo link
lingo push
```

ਜਾਂ ਕਿਸੇ ਇੰਜਨ ਨੂੰ ਸਿੱਧਾ ਕਾਲ ਕਰੋ, ਉਸਨੂੰ ID ਨਾਲ ਦਰਸਾਉਂਦੇ ਹੋਏ:

```bash
npm install @lingo.dev/sdk
```

```javascript
import { createClient } from "@lingo.dev/sdk";

const lingo = createClient({
  apiKey: process.env.LINGO_API_KEY,
  organizationId: "org_abc123",
});

const result = await lingo.run({
  engineId: "eng_abc123",
  sourceLocale: "en",
  targetLocales: ["de"],
  documents: [
    {
      key: "app",
      format: "json",
      content: { greeting: "Hello, world!", cta: "Get started" },
    },
  ],
  wait: true,
});

result.documents.app?.de; // { greeting: "Hallo, Welt!", cta: "Jetzt starten" }
result.failures; //          [] when every locale translated
```

`@lingo.dev/sdk` ਇੰਜਣ ਉੱਤੇ ਅਨੁਵਾਦ ਦਾ ਕੰਮ ਬਣਾਉਂਦਾ ਹੈ, ਦਸਤਾਵੇਜ਼ ਚੜ੍ਹਾਉਂਦਾ ਹੈ, ਇੰਜਣ ਵੱਲੋਂ ਚਲਾਏ ਜਾਂਦੇ ਹਰ ਪੜਾਅ ਦੇ ਪੂਰਾ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰਦਾ ਹੈ ਅਤੇ ਅਨੁਵਾਦ ਵਾਪਸ ਦਿੰਦਾ ਹੈ। ਜਿਨ੍ਹਾਂ ਭਾਸ਼ਾਈ ਖੇਤਰਾਂ ਲਈ ਅਨੁਵਾਦ ਅਸਫਲ ਰਹਿੰਦਾ ਹੈ, ਉਨ੍ਹਾਂ ਦੀ ਸੂਚੀ `result.failures` ਵਿੱਚ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਹੋਰ ਜਾਣਕਾਰੀ ਲਈ, [ਸਾਫ਼ਟਵੇਅਰ ਵਿਕਾਸ ਕਿੱਟ ਦੇ ਦਸਤਾਵੇਜ਼](https://lingo.dev/en/docs/sdk) ਵੇਖੋ।

| | |
| --- | --- |
| [Lingo.dev MCP](https://lingo.dev/en/docs/mcp) | ਤੁਹਾਡਾ ਕੋਡਿੰਗ ਏਜੰਟ ਉਸੇ ਗੱਲਬਾਤ ਵਿੱਚ, ਜਿੱਥੇ ਸਮੱਸਿਆ ਸਾਹਮਣੇ ਆਈ ਸੀ, ਇੱਕ ਇੰਜਨ ਬਣਾਉਂਦਾ ਹੈ, ਸ਼ਬਦਾਵਲੀ ਦੇ ਸ਼ਬਦ ਜੋੜਦਾ ਹੈ, ਨਿਯਮ ਸਹੀ ਕਰਦਾ ਹੈ ਅਤੇ ਦੋ ਇੰਜਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰਦਾ ਹੈ |
| [Lingo.dev CLI](https://lingo.dev/en/docs/cli) | ਸਰੋਤ ਫਾਈਲਾਂ push ਕਰੋ, ਅਨੁਵਾਦ pull ਕਰੋ—ਟਰਮੀਨਲ ਤੋਂ ਜਾਂ CI ਤੋਂ। ਅਠਾਰਾਂ ਫਾਰਮੈਟ: JSON, YAML, Markdown, MDX, PO, XLIFF, Flutter ARB, Android ਅਤੇ Xcode strings, SubRip, PHP |
| [CI/CD ਵਿੱਚ Lingo.dev](https://lingo.dev/en/docs/workflows) | CLI ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ GitHub Actions, GitLab CI/CD, Bitbucket Pipelines ਜਾਂ Node.js 22+ ਵਾਲੇ ਕਿਸੇ ਵੀ runner ਵਿੱਚ ਇੱਕ ਕਦਮ ਵਜੋਂ `lingo push` ਚਲਾਓ |
| [Lingo.dev GitHub ਐਪ](https://lingo.dev/en/docs/workflows/github-app) | ਇੱਕ ਵਾਰੀ ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਡਿਫਾਲਟ ਬ੍ਰਾਂਚ ਵੱਲ ਹਰ push ਇੱਕ ਅਨੁਵਾਦ pull request ਖੋਲ੍ਹਦਾ ਜਾਂ ਅਪਡੇਟ ਕਰਦਾ ਹੈ, ਜਾਂ ਅਨੁਵਾਦ ਉਸ pull request ਵਿੱਚ ਇੱਕ commit ਵਜੋਂ ਪਹੁੰਚ ਜਾਂਦੇ ਹਨ ਜਿਸਨੇ ਸਰੋਤ ਬਦਲਿਆ ਸੀ। ਕੋਈ runner ਨਹੀਂ, ਕੋਈ API ਕੁੰਜੀ secret ਨਹੀਂ, ਅਤੇ ਸੰਭਾਲਣ ਲਈ ਕੋਈ Lockfile ਨਹੀਂ |
| [Lingo.dev API](https://lingo.dev/en/docs/api) | ਹਰ ਭਾਸ਼ਾ ਜੋੜੇ ਲਈ ਇੱਕ ਸਮਕਾਲੀ ਕਾਲ, ਜਾਂ ਇੱਕ ਅਸਮਕਾਲੀ ਕੰਮ ਜੋ ਇੱਕ ਬੇਨਤੀ ਨੂੰ ਕਈ ਲੋਕੇਲਾਂ ਤੱਕ ਫੈਲਾਉਂਦਾ ਹੈ ਅਤੇ ਨਤੀਜੇ ਮਿਲਦੇ ਹੀ ਪਹੁੰਚਾ ਦਿੰਦਾ ਹੈ |

[ਆਪਣਾ ਪਹਿਲਾ ਸਥਾਨਕੀਕਰਨ ਇੰਜਨ ਬਣਾਓ →](https://lingo.dev)
