<p align="center">
  <a href="https://lingo.dev">
    <img src="https://raw.githubusercontent.com/lingodotdev/lingo.dev/main/content/banner.png" width="100%" alt="Lingo.dev – ସ୍ଥାନୀୟକରଣ ଇଞ୍ଜିନିୟରିଂ ପ୍ଲାଟଫର୍ମ" />
  </a>
</p>

<p align="center">
  <strong>Lingo.dev ହେଉଛି ସ୍ଥାନୀୟକରଣ ଇଞ୍ଜିନିୟରିଂ ପ୍ଲାଟଫର୍ମ: ଅନୁବାଦର ଗୁଣବତ୍ତା ମାପିବା, LLMs ସହିତ ଅନୁବାଦ କରିବା, ଏବଂ ମାତୃଭାଷୀମାନଙ୍କ ଦ୍ୱାରା ପ୍ରୁଫ୍‌ରିଡ୍ କରାଇବା ପାଇଁ ସର୍ବଶ୍ରେଷ୍ଠ ଉପାୟ।</strong>
</p>

<p align="center">
  <a href="https://lingo.dev/en/docs">ଡକ୍ସ</a> •
  <a href="https://lingo.dev">ପ୍ଲାଟଫର୍ମ</a> •
  <a href="https://lingo.dev/go/discord">Discord</a>
</p>

<p align="center">
  <a href="https://lingo.dev/en"><img src="https://img.shields.io/badge/Product%20Hunt-%231%20DevTool%20of%20the%20Month-orange?logo=producthunt&style=flat-square" alt="Product Hunt ର ମାସର #1 DevTool" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/blob/main/LICENSE.md"><img src="https://img.shields.io/github/license/lingodotdev/lingo.dev" alt="ଲାଇସେନ୍ସ" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/commits/main"><img src="https://img.shields.io/github/last-commit/lingodotdev/lingo.dev" alt="ଶେଷ commit" /></a>
</p>

> [!WARNING]
> `lingo.dev` ଏନ୍‌ପିଏମ୍ ପ୍ୟାକେଜ୍‌ର ବ୍ୟବହାର ଆଉ ସୁପାରିସ କରାଯାଉନାହିଁ ଏବଂ ଏହାର ସ୍ଥାନ ନେଇଛି `@lingo.dev/cli`। ଏହା ବ୍ୟବହାର କରୁଥିବା V1 API ୨୯ ଜାନୁଆରୀ ୨୦୨୭ରେ ବନ୍ଦ ହେବା ସହିତ ଏହି ପ୍ୟାକେଜ୍ ପାଇଁ ସହାୟତା ମଧ୍ୟ ଶେଷ ହେବ।
> ସ୍ଥାନାନ୍ତରଣ ମାର୍ଗଦର୍ଶିକା ଅନୁସରଣ କରନ୍ତୁ: https://lingo.dev/en/docs/cli/migrate-from-v0

---

## ଟିମ୍‌ମାନେ Lingo.dev ଉପରେ ସ୍ଥାନୀୟକରଣ ଇଞ୍ଜିନ ତିଆରି କରନ୍ତି

ଏକ [ସ୍ଥାନୀୟକରଣ ଇଞ୍ଜିନ](https://lingo.dev/en/docs/platform/engines) ହେଉଛି ଏକ ଅବସ୍ଥାସମ୍ପନ୍ନ ଅନୁବାଦ API, ଯାହାକୁ ଆପଣଙ୍କ ଟିମ୍ ବିନ୍ୟାସ କରେ ଏବଂ Lingo.dev ଚଳାଏ। ପ୍ରତ୍ୟେକ ପ୍ରୋଡକ୍ଟ, ପ୍ରତ୍ୟେକ ବିଷୟବସ୍ତୁ ପ୍ରକାର, କିମ୍ବା ପ୍ରତ୍ୟେକ ବ୍ରାଣ୍ଡ ପାଇଁ ଗୋଟିଏ କରି ତିଆରି କରନ୍ତୁ। ଏକ ଇଞ୍ଜିନ ମାଧ୍ୟମରେ ଯାଇଥିବା ପ୍ରତ୍ୟେକ ଅନୁରୋଧରେ, ଆପଣ ତାହାରେ ବିନ୍ୟାସ କରିଥିବା ସବୁକିଛି ଏକ ନିର୍ଦ୍ଧାରିତ ଅଗ୍ରାଧିକାର କ୍ରମରେ ଲାଗୁ ହୁଏ:

| ସ୍ତର | ଆପଣ କ'ଣ ବିନ୍ୟାସ କରନ୍ତି | ଡକ୍ସରୁ |
| --- | --- | --- |
| [LLM ମଡେଲଗୁଡ଼ିକ](https://lingo.dev/en/docs/platform/llm-models) | କେଉଁ ମଡେଲ୍ ପ୍ରତ୍ୟେକ ଭାଷା-ଯୁଗଳକୁ ସମ୍ଭାଳେ, ଶ୍ରେଣୀକ୍ରମିତ fallback ସହିତ | ୪୦୦+ ମଡେଲ୍; ପ୍ରତିକ୍ରିୟାରେ ଚାଲିଥିବା ମଡେଲର ନାମ ଦିଆଯାଏ |
| [ବ୍ରାଣ୍ଡ ଭଏସ୍](https://lingo.dev/en/docs/platform/brand-voices) | ପ୍ରତ୍ୟେକ ଭାଷାରେ ଆପଣଙ୍କ ପ୍ରୋଡକ୍ଟ କିପରି କଥା କହେ, ପ୍ରତ୍ୟେକ ଲୋକେଲ୍ ପାଇଁ ଗୋଟିଏ ପାଠ୍ୟ | ପ୍ରତ୍ୟେକ ବଜାର ଅନୁଯାୟୀ ସ୍ୱର ଓ ଔପଚାରିକତା |
| [ନିୟମଗୁଡ଼ିକ](https://lingo.dev/en/docs/platform/rules) | ସାଧାରଣ ମଡେଲ୍ ଯାହା ଧରିପାରେ ନାହିଁ ସେହି ଭାଷାଗତ ପ୍ରଚଳନଗୁଡ଼ିକ | ସ୍ପାନିଶରେ ବିଶେଷଣର ସ୍ଥାନ; ପ୍ରତିଶତ ଚିହ୍ନ ପୂର୍ବରୁ ଗୋଟିଏ ଖାଲି ସ୍ଥାନ |
| [ଶବ୍ଦକୋଷ](https://lingo.dev/en/docs/platform/glossaries) | ଅର୍ଥ ଅନୁସାରେ ମେଳିଥିବା, ପ୍ରତ୍ୟେକ ଲୋକେଲ୍ ପାଇଁ ସଠିକ୍ ଶବ୍ଦ ମ୍ୟାପିଂ | "911" ୟୁରୋପୀୟ ବଜାର ପାଇଁ "112" ହୋଇଯାଏ; ପ୍ରୋଡକ୍ଟ ନାମଗୁଡ଼ିକ ଯଥାବତ୍ ରହେ |
| [AI ସମୀକ୍ଷକମାନେ](https://lingo.dev/en/docs/platform/ai-reviewers) | ପ୍ରତ୍ୟେକ ଅନୁବାଦ ପରେ ଚାଲୁଥିବା ସ୍କୋରିଂ | GEMBA ସ୍କୋର, BERTScore, ଶବ୍ଦକୋଷ ଅନୁସରଣ |

ଶବ୍ଦକୋଷ, ନିୟମସମୂହ, ଏବଂ ବ୍ରାଣ୍ଡ ଭଏସ୍ ଆପଣଙ୍କ ସଂଗଠନର ଅଂଶ, ଏବଂ ଏକ ଇଞ୍ଜିନ ସେଗୁଡ଼ିକୁ ସଂଲଗ୍ନତା ମାଧ୍ୟମରେ ଲାଗୁ କରେ। ଗୋଟିଏ ଶବ୍ଦକୋଷ ପାଞ୍ଚଟି ଇଞ୍ଜିନକୁ ନିୟନ୍ତ୍ରଣ କରିପାରେ, ଏବଂ ଗୋଟିଏ ସମ୍ପାଦନା ସମସ୍ତ ପାଞ୍ଚଟିକୁ ପହଞ୍ଚିଯାଏ। ପରିବର୍ତ୍ତନଟି live ହେବା ପୂର୍ବରୁ [Playground](https://lingo.dev/en/docs/platform/playground) ରେ ପରୀକ୍ଷା କରନ୍ତୁ: ଏକ ଇଞ୍ଜିନକୁ ଗୋଟିଏ raw model ସହିତ, କିମ୍ବା ଦୁଇଟି ଇଞ୍ଜିନକୁ ପାଶାପାଶି ତୁଳନା କରନ୍ତୁ। ଇଞ୍ଜିନଗୁଡ଼ିକ ପ୍ଲାଟଫର୍ମରେ ବିନ୍ୟାସ ହୁଏ, ଯେଉଁଠାରେ ସ୍ଥାନୀୟକରଣ ଟିମ୍ ସ୍ଥାନୀୟକରଣ ପୂର୍ବାଧାର ଚଳାଏ।

## କୋଡ୍‌ରୁ ଆପଣଙ୍କ ଇଞ୍ଜିନଗୁଡ଼ିକୁ ପହଞ୍ଚନ୍ତୁ

ଏକ ରିପୋଜିଟୋରିରେ ଥିବା ବିଷୟବସ୍ତୁକୁ ଅନୁବାଦ କରନ୍ତୁ। `lingo push` ଫାଇଲଗୁଡ଼ିକୁ `.lingo/config.json` ରେ ନାମିତ ଇଞ୍ଜିନକୁ ପଠାଏ, ଏବଂ `lingo pull` ଯେକୌଣସି ମେସିନରୁ ଅନୁବାଦଗୁଡ଼ିକୁ ପୁଣି ଲେଖେ:

```bash
npm install -g @lingo.dev/cli
lingo init && lingo link
lingo push
```

କିମ୍ବା, ID ଦେଇ ଏକ ଇଞ୍ଜିନକୁ ସିଧାସଳଖ ଡାକନ୍ତୁ:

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

`@lingo.dev/sdk` ଇଞ୍ଜିନ୍‌ରେ ଏକ ଅନୁବାଦ କାର୍ଯ୍ୟ ସୃଷ୍ଟି କରେ, ଦସ୍ତାବିଜଗୁଡ଼ିକୁ ଅପଲୋଡ୍ କରେ ଏବଂ ଇଞ୍ଜିନ୍ ଦ୍ୱାରା ପରିଚାଳିତ ପ୍ରତ୍ୟେକ ପର୍ଯ୍ୟାୟ ସମ୍ପୂର୍ଣ୍ଣ ହେବା ପର୍ଯ୍ୟନ୍ତ ଅପେକ୍ଷା କରି ଅନୁବାଦଗୁଡ଼ିକୁ ଫେରାଏ। ଯେଉଁ ଭାଷା-ଅଞ୍ଚଳ ପାଇଁ ଅନୁବାଦ ବିଫଳ ହୁଏ, ସେଗୁଡ଼ିକୁ `result.failures`ରେ ତାଲିକାଭୁକ୍ତ କରାଯାଏ। ଅଧିକ ସୂଚନା ପାଇଁ [SDK ଦସ୍ତାବିଜ](https://lingo.dev/en/docs/sdk) ଦେଖନ୍ତୁ।

| | |
| --- | --- |
| [Lingo.dev MCP](https://lingo.dev/en/docs/mcp) | ଆପଣଙ୍କ କୋଡିଂ ଏଜେଣ୍ଟ ଗୋଟିଏ ଇଞ୍ଜିନ ତିଆରି କରେ, ଶବ୍ଦକୋଷ ଶବ୍ଦ ଯୋଡ଼େ, ନିୟମଗୁଡ଼ିକୁ ସୁସମନ୍ୱୟ କରେ, ଏବଂ ସମସ୍ୟା ଯେଉଁ ଆଲୋଚନାରେ ଦେଖାଦେଇଥିଲା ସେଠାରୁ ଦୁଇଟି ଇଞ୍ଜିନକୁ ତୁଳନା କରେ |
| [Lingo.dev CLI](https://lingo.dev/en/docs/cli) | ଟର୍ମିନାଲରୁ କିମ୍ବା CI ରୁ ଉତ୍ସ ଫାଇଲଗୁଡ଼ିକୁ push କରନ୍ତୁ ଏବଂ ଅନୁବାଦଗୁଡ଼ିକୁ pull କରନ୍ତୁ। ଅଠାରୋଟି ଫର୍ମାଟ୍: JSON, YAML, Markdown, MDX, PO, XLIFF, Flutter ARB, Android ଏବଂ Xcode strings, SubRip, PHP |
| [Lingo.dev in CI/CD](https://lingo.dev/en/docs/workflows) | CLI ଇନ୍ସ୍ଟଲ୍ କରନ୍ତୁ ଏବଂ GitHub Actions, GitLab CI/CD, Bitbucket Pipelines, କିମ୍ବା Node.js 22+ ସହିତ ଯେକୌଣସି runner ରେ `lingo push` କୁ ଗୋଟିଏ ପଦକ୍ଷେପ ଭାବେ ଚାଲାନ୍ତୁ |
| [Lingo.dev GitHub App](https://lingo.dev/en/docs/workflows/github-app) | ଗୋଟେଥର ଇନ୍ସ୍ଟଲ୍ କରନ୍ତୁ, ଏବଂ default branch କୁ ପ୍ରତ୍ୟେକ push ଏକ translation pull request ଖୋଲେ କିମ୍ବା ଅଦ୍ୟତନ କରେ, କିମ୍ବା ଅନୁବାଦଗୁଡ଼ିକ ସେହି pull request ରେ ଏକ commit ଭାବେ ପହଞ୍ଚେ ଯାହା ଉତ୍ସକୁ ପରିବର୍ତ୍ତନ କରିଥିଲା। କୌଣସି runner ନାହିଁ, କୌଣସି API key secret ନାହିଁ, ପରିଚାଳନା ପାଇଁ କୌଣସି Lockfile ନାହିଁ |
| [Lingo.dev API](https://lingo.dev/en/docs/api) | ପ୍ରତ୍ୟେକ ଭାଷା-ଯୁଗଳ ପାଇଁ ଗୋଟିଏ synchronous call, କିମ୍ବା ଗୋଟିଏ async job ଯାହା ଗୋଟିଏ ଅନୁରୋଧକୁ ଅନେକ ଲୋକେଲ୍‌କୁ ପ୍ରସାରଣ କରେ ଏବଂ ଫଳାଫଳ ଆସିବା ସହିତ ପହଞ୍ଚାଏ |

[ଆପଣଙ୍କ ପ୍ରଥମ ସ୍ଥାନୀୟକରଣ ଇଞ୍ଜିନ ତିଆରି କରନ୍ତୁ →](https://lingo.dev)
