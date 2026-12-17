<p align="center">
  <a href="https://lingo.dev">
    <img src="https://raw.githubusercontent.com/lingodotdev/lingo.dev/main/content/banner.png" width="100%" alt="Lingo.dev – લોકલાઇઝેશન એન્જિનિયરિંગ પ્લેટફોર્મ" />
  </a>
</p>

<p align="center">
  <strong>Lingo.dev એ લોકલાઇઝેશન એન્જિનિયરિંગ પ્લેટફોર્મ છે: અનુવાદની ગુણવત્તા માપવા, LLMs વડે અનુવાદ કરવા અને મૂળ ભાષાભાષીઓ પાસેથી પ્રૂફરીડિંગ કરાવવા માટેનો શ્રેષ્ઠ રસ્તો.</strong>
</p>

<p align="center">
  <a href="https://lingo.dev/en/docs">દસ્તાવેજીકરણ</a> •
  <a href="https://lingo.dev">પ્લેટફોર્મ</a> •
  <a href="https://lingo.dev/go/discord">Discord</a>
</p>

<p align="center">
  <a href="https://lingo.dev/en"><img src="https://img.shields.io/badge/Product%20Hunt-%231%20DevTool%20of%20the%20Month-orange?logo=producthunt&style=flat-square" alt="Product Hunt પર મહિનાનો #1 DevTool" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/blob/main/LICENSE.md"><img src="https://img.shields.io/github/license/lingodotdev/lingo.dev" alt="લાઇસન્સ" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/commits/main"><img src="https://img.shields.io/github/last-commit/lingodotdev/lingo.dev" alt="છેલ્લો કમિટ" /></a>
</p>

> [!WARNING]
> `lingo.dev` npm પૅકેજનો ઉપયોગ હવે ભલામણપાત્ર નથી અને તેના સ્થાને `@lingo.dev/cli` ઉપલબ્ધ છે. તે જે V1 APIને કૉલ કરે છે તે 29 જાન્યુઆરી 2027ના રોજ બંધ થશે અને તે જ દિવસે આ પૅકેજ માટેનો સપોર્ટ પણ સમાપ્ત થશે.
> સ્થળાંતર માટેની માર્ગદર્શિકાને અનુસરો: https://lingo.dev/en/docs/cli/migrate-from-v0

---

## ટીમો Lingo.dev પર લોકલાઇઝેશન એન્જિન બનાવે છે

[લોકલાઇઝેશન એન્જિન](https://lingo.dev/en/docs/platform/engines) એ સ્ટેટફુલ અનુવાદ API છે, જેને તમારી ટીમ ગોઠવે છે અને Lingo.dev ચલાવે છે. દરેક પ્રોડક્ટ માટે, દરેક સામગ્રી પ્રકાર માટે અથવા દરેક બ્રાન્ડ માટે એક એન્જિન બનાવો. એન્જિન મારફતે જતી દરેક વિનંતી તેમાં તમે ગોઠવેલી દરેક વસ્તુને પ્રાથમિકતાના નક્કી કરેલા ક્રમમાં લાગુ કરે છે:

| સ્તર | તમે શું ગોઠવો છો | દસ્તાવેજીકરણમાંથી |
| --- | --- | --- |
| [LLM મોડલ્સ](https://lingo.dev/en/docs/platform/llm-models) | ક્રમબદ્ધ વિકલ્પો સાથે, દરેક ભાષા-જોડી માટે કયું મોડલ કામ કરે છે | 400+ મોડલ્સ; પ્રતિભાવમાં કયું મોડલ ચલાવાયું તે નામ સાથે બતાવે છે |
| [બ્રાન્ડ અવાજ](https://lingo.dev/en/docs/platform/brand-voices) | દરેક ભાષામાં તમારું પ્રોડક્ટ કેવી રીતે બોલે છે, દરેક લોકેલ માટે એક લખાણ | દરેક બજાર માટે ટોન અને ઔપચારિકતા |
| [નિયમો](https://lingo.dev/en/docs/platform/rules) | સામાન્ય મોડલથી ચૂકી જતી ભાષાકીય પરંપરાઓ | સ્પેનિશમાં વિશેષણનું સ્થાન, ટકાવારી ચિહ્ન પહેલાં ખાલી જગ્યા |
| [શબ્દકોશ](https://lingo.dev/en/docs/platform/glossaries) | અર્થના આધારે મેળ ખાતા, દરેક લોકેલ માટે ચોક્કસ શબ્દ-મેળાપ | "911" યુરોપિયન બજારો માટે "112" બને છે; પ્રોડક્ટનાં નામ જેમનાં તેમ જ રહે છે |
| [AI સમીક્ષકો](https://lingo.dev/en/docs/platform/ai-reviewers) | દરેક અનુવાદ પછી ચાલતું સ્કોરિંગ | GEMBA સ્કોર્સ, BERTScore, શબ્દકોશ અનુરૂપતા |

શબ્દકોશો, નિયમસંગ્રહો અને બ્રાન્ડ અવાજો તમારી સંસ્થાના હોય છે, અને એન્જિન તેમને જોડાણ દ્વારા લાગુ કરે છે. એક શબ્દકોશ પાંચ એન્જિનને સંભાળી શકે છે, અને એક ફેરફાર પાંચેય સુધી પહોંચે છે. ફેરફાર લાઇવ થાય તે પહેલાં [Playground](https://lingo.dev/en/docs/platform/playground) માં તેને ચકાસો: એક એન્જિનની સરખામણી મૂળ મોડલ સામે કરો, અથવા બે એન્જિનને બાજુબાજુ સરખાવો. એન્જિનો પ્લેટફોર્મ પર ગોઠવાય છે, જ્યાં લોકલાઇઝેશન ટીમ લોકલાઇઝેશન માળખું સંચાલિત કરે છે.

## કોડમાંથી તમારા એન્જિન સુધી પહોંચો

રિપોઝિટરીમાં રહેલી સામગ્રીનો અનુવાદ કરો. `lingo push` ફાઇલોને `.lingo/config.json` માં નામ આપેલા એન્જિન સુધી મોકલે છે, અને `lingo pull` કોઈપણ મશીન પરથી અનુવાદો પાછા લખે છે:

```bash
npm install -g @lingo.dev/cli
lingo init && lingo link
lingo push
```

અથવા, ID દ્વારા નામ આપી સીધું એન્જિન કૉલ કરો:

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

`@lingo.dev/sdk` એન્જિન પર અનુવાદનું કાર્ય બનાવે છે, દસ્તાવેજો અપલોડ કરે છે, એન્જિન દ્વારા ચલાવવામાં આવતો દરેક તબક્કો પૂર્ણ થાય ત્યાં સુધી રાહ જુએ છે અને અનુવાદો પરત આપે છે. જે ભાષા-પ્રદેશો માટે અનુવાદ નિષ્ફળ થયો હોય, તેમની યાદી `result.failures` માં આપે છે. વધુ માહિતી માટે, [SDK દસ્તાવેજો](https://lingo.dev/en/docs/sdk) જુઓ.

| | |
| --- | --- |
| [Lingo.dev MCP](https://lingo.dev/en/docs/mcp) | તમારો કોડિંગ એજન્ટ એન્જિન બનાવે છે, શબ્દકોશનાં શબ્દો ઉમેરે છે, નિયમોને સુનિશ્ચિત કરે છે અને સમસ્યા જ્યાં સામે આવી હતી એ જ વાતચીતમાંથી બે એન્જિનની સરખામણી કરે છે |
| [Lingo.dev CLI](https://lingo.dev/en/docs/cli) | ટર્મિનલમાંથી અથવા CIમાંથી સોર્સ ફાઇલો push કરો અને અનુવાદો pull કરો. અઢાર ફોર્મેટ્સ: JSON, YAML, Markdown, MDX, PO, XLIFF, Flutter ARB, Android અને Xcode strings, SubRip, PHP |
| [Lingo.dev in CI/CD](https://lingo.dev/en/docs/workflows) | CLI ઇન્સ્ટોલ કરો અને GitHub Actions, GitLab CI/CD, Bitbucket Pipelines અથવા Node.js 22+ ધરાવતા કોઈપણ રનર માં `lingo push` ને એક પગલા તરીકે ચલાવો |
| [Lingo.dev GitHub App](https://lingo.dev/en/docs/workflows/github-app) | માત્ર એક વાર ઇન્સ્ટોલ કરો, અને પછી default branch પરનો દરેક push અનુવાદ pull request ખોલે છે અથવા અપડેટ કરે છે, અથવા સોર્સ બદલનાર pull request માં અનુવાદો commit તરીકે પહોંચે છે. કોઈ રનર નહીં, કોઈ API key secret નહીં અને સંભાળવાનો કોઈ Lockfile નહીં |
| [Lingo.dev API](https://lingo.dev/en/docs/api) | દરેક ભાષા-જોડી માટે એક synchronous કૉલ, અથવા એક async job જે એક વિનંતીને ઘણા લોકેલ્સ સુધી પહોંચાડે છે અને પરિણામો મળતાં જાય તેમ પરત આપે છે |

[તમારું પહેલું લોકલાઇઝેશન એન્જિન બનાવો →](https://lingo.dev)
