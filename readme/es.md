<p align="center">
  <a href="https://lingo.dev">
    <img src="https://raw.githubusercontent.com/lingodotdev/lingo.dev/main/content/banner.png" width="100%" alt="Lingo.dev – plataforma de ingeniería de localización" />
  </a>
</p>

<p align="center">
  <strong>Lingo.dev es la plataforma de ingeniería de localización: la mejor forma de medir la calidad de las traducciones, traducir con LLM y revisarlas con hablantes nativos.</strong>
</p>

<p align="center">
  <a href="https://lingo.dev/en/docs">Documentación</a> •
  <a href="https://lingo.dev">Plataforma</a> •
  <a href="https://lingo.dev/go/discord">Discord</a>
</p>

<p align="center">
  <a href="https://lingo.dev/en"><img src="https://img.shields.io/badge/Product%20Hunt-%231%20DevTool%20of%20the%20Month-orange?logo=producthunt&style=flat-square" alt="DevTool n.º 1 del mes en Product Hunt" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/blob/main/LICENSE.md"><img src="https://img.shields.io/github/license/lingodotdev/lingo.dev" alt="Licencia" /></a>
  <a href="https://github.com/lingodotdev/lingo.dev/commits/main"><img src="https://img.shields.io/github/last-commit/lingodotdev/lingo.dev" alt="Último commit" /></a>
</p>

> [!WARNING]
> El paquete npm `lingo.dev` está obsoleto y se ha sustituido por `@lingo.dev/cli`. Dejará de recibir soporte el 29 de enero de 2027, cuando se retire la API V1 a la que realiza llamadas.
> Sigue la guía de migración: https://lingo.dev/en/docs/cli/migrate-from-v0

---

## Los equipos crean motores de localización en Lingo.dev

Un [motor de localización](https://lingo.dev/en/docs/platform/engines) es una API de traducción con estado que tu equipo configura y Lingo.dev ejecuta. Crea uno por producto, por tipo de contenido o por marca. Cada solicitud que pasa por un motor aplica todo lo que hayas configurado en él en un orden de prioridad fijo:

| Capa | Qué configuras | Según la documentación |
| --- | --- | --- |
| [Modelos LLM](https://lingo.dev/en/docs/platform/llm-models) | Qué modelo gestiona cada par de idiomas, con alternativas de respaldo ordenadas por prioridad | Más de 400 modelos; la respuesta indica qué modelo se ha ejecutado |
| [Voz de marca](https://lingo.dev/en/docs/platform/brand-voices) | Cómo habla tu producto en cada idioma, con un texto por idioma | Tono y grado de formalidad por mercado |
| [Reglas](https://lingo.dev/en/docs/platform/rules) | Las convenciones lingüísticas que un modelo genérico pasa por alto | La posición del adjetivo en español, un espacio antes del signo de porcentaje |
| [Glosario](https://lingo.dev/en/docs/platform/glossaries) | Correspondencias exactas de términos por idioma, según su significado | "911" pasa a ser "112" en los mercados europeos; los nombres de producto se mantienen |
| [Evaluadores de IA](https://lingo.dev/en/docs/platform/ai-reviewers) | Puntuación que se ejecuta después de cada traducción | Puntuaciones GEMBA, BERTScore y cumplimiento del glosario |

Los glosarios, conjuntos de reglas y voces de marca pertenecen a tu organización, y un motor los aplica al vincularlos. Un glosario puede gobernar cinco motores, y una sola edición llega a los cinco. Prueba un cambio en el [Playground](https://lingo.dev/en/docs/platform/playground) antes de ponerlo en producción: compara un motor con un modelo sin ajustar, o dos motores en paralelo. Los motores se configuran en la plataforma, donde el equipo de localización gestiona toda la infraestructura de localización.

## Accede a tus motores desde el código

Traduce el contenido de un repositorio. `lingo push` envía los archivos al motor indicado en `.lingo/config.json`, y `lingo pull` devuelve las traducciones desde cualquier equipo:

```bash
npm install -g @lingo.dev/cli
lingo init && lingo link
lingo push
```

O llama a un motor directamente, indicando su ID:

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

`@lingo.dev/sdk` crea una tarea de traducción en el motor, sube los documentos, espera a que el motor complete todas las etapas y devuelve las traducciones. Los idiomas cuya traducción haya fallado se recogen en `result.failures`. Para más información, consulta la [documentación del SDK](https://lingo.dev/en/docs/sdk).

| | |
| --- | --- |
| [Lingo.dev MCP](https://lingo.dev/en/docs/mcp) | Tu agente de programación crea un motor, añade términos al glosario, ajusta reglas y compara dos motores desde la misma conversación en la que surgió el problema |
| [Lingo.dev CLI](https://lingo.dev/en/docs/cli) | Envía archivos fuente y recupera traducciones desde un terminal o desde CI. Dieciocho formatos: JSON, YAML, Markdown, MDX, PO, XLIFF, Flutter ARB, cadenas de Android y Xcode, SubRip, PHP |
| [Lingo.dev en CI/CD](https://lingo.dev/en/docs/workflows) | Instala la CLI y ejecuta `lingo push` como un paso en GitHub Actions, GitLab CI/CD, Bitbucket Pipelines o cualquier runner con Node.js 22+ |
| [Lingo.dev GitHub App](https://lingo.dev/en/docs/workflows/github-app) | Instálala una vez y cada push a la rama predeterminada abrirá o actualizará una pull request de traducción, o las traducciones llegarán como un commit en la pull request que modificó el original. Sin runner, sin secretos de clave API y sin Lockfile que gestionar |
| [Lingo.dev API](https://lingo.dev/en/docs/api) | Una llamada síncrona por cada par de idiomas, o un trabajo asíncrono que distribuye una solicitud entre muchos idiomas y entrega los resultados a medida que llegan |

[Crea tu primer motor de localización →](https://lingo.dev)
