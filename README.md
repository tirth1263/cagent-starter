# cagent-starter

A compact, production-minded starter project for building a multi-agent technical writing workflow with cagent / Docker Agent.

[Live website](https://tirth1263.github.io/cagent-starter/) | [Agent configuration](./nebius_blog_agent.yaml) | [Original starter source](https://github.com/Arindam200/awesome-ai-apps/tree/main/starter_ai_agents/cagent_starter)

![AI agent workflow hero image](./docs/assets/hero-ai-workflow.png)

## Why this project is useful

This repository shows how to define a small but meaningful AI agent team in one YAML file. Instead of asking one model to research, reason, and write all at once, the workflow separates responsibilities across focused agents:

- A root coordinator that owns the workflow.
- A web search agent that gathers current research and sources.
- A writer agent that turns the research into a polished 750-word technical blog post.

The result is a practical starting point for anyone learning agent orchestration, cagent configuration, provider setup, or multi-step AI writing pipelines.

## Architecture

```mermaid
flowchart LR
    prompt["User writing prompt"] --> root["root coordinator"]
    root --> search["web_search_agent"]
    search --> sources["Research with sources"]
    sources --> root
    root --> writer["writer"]
    writer --> post["750-word technical blog post"]
```

## Project files

| File                     | Purpose                                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `nebius_blog_agent.yaml` | Defines the root coordinator, web search agent, writer agent, Nebius model provider, and DuckDuckGo MCP search tool. |
| `docs/index.html`        | Published static project website for GitHub Pages.                                                                   |
| `docs/styles.css`        | Responsive visual design for the website.                                                                            |
| `docs/script.js`         | Small progressive enhancement for copying the run command.                                                           |

## Prerequisites

Install Docker Agent or cagent. Docker's maintained agent framework is now called Docker Agent; in older Docker Desktop releases, the same feature was called cagent.

On Windows:

```powershell
winget install Docker.Agent
```

On macOS:

```bash
brew install docker-agent
```

You also need a Nebius API key because this starter uses the `nebius` model provider.

PowerShell:

```powershell
$env:NEBIUS_API_KEY="your_nebius_api_key"
```

Bash or zsh:

```bash
export NEBIUS_API_KEY="your_nebius_api_key"
```

## Run the agent

Clone the repository and run the YAML configuration:

```bash
git clone https://github.com/tirth1263/cagent-starter.git
cd cagent-starter
cagent run nebius_blog_agent.yaml
```

If your installation exposes the newer Docker Agent CLI command, use:

```bash
docker agent run nebius_blog_agent.yaml
```

Example prompt:

```text
Write a technical blog post about how MCP servers improve AI agent workflows.
```

## How the workflow behaves

The root agent receives the task and calls exactly one sub-agent at a time. First it transfers the task to `web_search_agent`, which searches the web through the Docker DuckDuckGo MCP tool and returns sourced research. The root agent then transfers the researched topic to `writer`, which writes a structured technical article for a professional audience.

This pattern is intentionally small. It is easy to understand, easy to modify, and useful as a base for more advanced agent teams.

## Ideas for extending it

- Add an editor agent that checks clarity, factual consistency, and tone.
- Add a diagram agent that creates Mermaid diagrams for technical posts.
- Swap the model provider to OpenAI, Anthropic, Google, or a local Docker Model Runner setup.
- Add a publishing agent that exports the final post to Markdown, Notion, or a CMS.
- Add stronger source validation before the writing step.

## Website

The website is stored in `docs/` so it can be published directly through GitHub Pages from the `main` branch. It is a static site and does not require a build step.

## Credits

This project is adapted from the `cagent_starter` example in [Arindam200/awesome-ai-apps](https://github.com/Arindam200/awesome-ai-apps/tree/main/starter_ai_agents/cagent_starter), which is distributed under the MIT License.

## License

MIT
