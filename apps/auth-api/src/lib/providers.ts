import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const PROVIDERS_COLLECTION: ContentCollection<"providers"> = {
  id: "providers",
  indexRoute: "/providers",
  articleRoute: "/providers/$slug",
  name: "Providers",
  indexTitle: "AI coding agents that Zopb runs",
  indexDescription:
    "Claude Code, Codex, Gemini, Grok, Cursor, GitHub Copilot, OpenCode, Cline, Muse Code, Pi, Inception, ACP agents and local models in one desktop app: how to set each one up, and what Zopb adds to it.",
  indexSocialImage: {
    path: "/social/providers.jpg",
    alt: "Open to possibility. Two Zopb agents beside a glass frame",
  },
  feedTitle: "Zopb providers",
  backLabel: "All providers",
  moreTitle: "More providers",
  imageEyebrow: "ZOPB · PROVIDERS",
  articles: publishedFirst([
    {
      slug: "claude-code",
      title: "Claude Code GUI: Run Claude Code in a Desktop App",
      description:
        "Run Claude Code in Zopb on macOS, Windows or Linux. Sign in with your Claude plan, then give it a team, shared channels and an app on your phone.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "codex",
      title: "Codex Desktop App for macOS, Windows and Linux",
      description:
        "Run OpenAI Codex in Zopb on macOS, Windows or Linux. Sign in with ChatGPT, then give Codex a team, shared channels and an app on your phone.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "gemini",
      title: "Gemini Agent Desktop App: Run Gemini in Zopb",
      description:
        "Run Gemini in Zopb through Antigravity. Sign in with Google for interactive sessions or connect a Gemini API key for agent handoffs and routines.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-11-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "grok",
      title: "Grok CLI GUI: Run the Grok Coding Agent in Zopb",
      description:
        "Run the Grok coding agent in Zopb on macOS, Windows or Linux. Sign in with xAI, then give it a team, shared channels and an app on your phone.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cursor",
      title: "Cursor CLI GUI: Run the Cursor Agent in Zopb",
      description:
        "Run the Cursor agent outside the editor, in Zopb on macOS, Windows or Linux. Give it a team and shared channels with agents on other providers.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "copilot",
      title: "GitHub Copilot CLI GUI: Run Copilot Agents in Zopb",
      description:
        "Run the GitHub Copilot CLI in Zopb on macOS, Windows or Linux, with your Copilot plan. Give it a team, a backup model and an app on your phone.",
      publishedAt: "2026-12-04",
      author: NEWS_AUTHOR,
    },
    {
      slug: "opencode",
      title: "OpenCode GUI: Run OpenCode and Its Free Models in Zopb",
      description:
        "Run OpenCode in Zopb on macOS, Windows or Linux, with its free models and no account. Give it a team and shared channels with agents on other providers.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cline",
      title: "Cline Desktop App: Run Cline Without an Editor in Zopb",
      description:
        "Run the Cline agent without an editor, in Zopb on macOS, Windows or Linux. Give it a team and shared channels with agents on other providers.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "local-models",
      title: "Ollama and LM Studio Agent App: Run Local Models in Zopb",
      description:
        "Run a coding agent on a model from Ollama or LM Studio, in Zopb on macOS, Windows or Linux. The model and your files stay on your computer.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "muse-code",
      title: "Muse Code GUI: Run Meta's Coding Agent in Zopb",
      description:
        "Run Muse Code in Zopb on macOS, Windows or Linux. Sign in with your Meta account, then give it a team, shared channels and an app on your phone.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "pi",
      title: "Pi Coding Agent GUI: Run Pi in Zopb",
      description:
        "Run the Pi coding agent in Zopb on macOS, Windows or Linux, with the providers you sign in to. Give it a team and shared channels with agents on other providers.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "inception",
      title: "Mercury Agent App: Run Inception's Mercury Models in Zopb",
      description:
        "Run a coding agent on Inception's Mercury diffusion models, in Zopb on macOS, Windows or Linux. Give it a team and shared channels with agents on other providers.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "custom-agents",
      title: "ACP Agent GUI: Run Goose, Qwen Code and Oh My Pi in Zopb",
      description:
        "Run any Agent Client Protocol agent in Zopb on macOS, Windows or Linux, such as Goose, Qwen Code or Oh My Pi. Give it a team and an app on your phone.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
  ]),
};
