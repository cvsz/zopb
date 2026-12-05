import type { ArticleBody } from "../body";
import { AgenticAIDefinition } from "./agentic-ai-definition";
import { AIAgentProductivity } from "./ai-agent-productivity";
import { AIAgentWorkflows } from "./ai-agent-workflows";
import { AIAgentsExamples } from "./ai-agents-examples";
import { AIAgentsVsAgenticAI } from "./ai-agents-vs-agentic-ai";
import { AITeammatesVsAIChatbots } from "./ai-teammates-vs-ai-chatbots";
import { AIWorkspaceVsChat } from "./ai-workspace-vs-chat";
import { FixAgentErrors } from "./fix-agent-errors";
import { ImportGrokBotAgents } from "./import-grok-bot-agents";
import { ImportHermesAgents } from "./import-hermes-agents";
import { InstallZopbVPS } from "./install-zopb-vps";
import { IsZopbOpenSource } from "./is-zopb-open-source";
import { Zopb101 } from "./zopb-101";
import { ZopbHostedServers } from "./zopb-hosted-servers";
import { ZopbMarketplace } from "./zopb-marketplace";
import { UpgradeZopbHostedServer } from "./upgrade-zopb-hosted-server";
import { WhatAreAIAgents } from "./what-are-ai-agents";
import { WhatsAppAIAgent } from "./whatsapp-ai-agent";
import { WtfIsZopb } from "./wtf-is-zopb";

export const GUIDE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "whatsapp-ai-agent": WhatsAppAIAgent,
  "upgrade-zopb-hosted-server": UpgradeZopbHostedServer,
  "is-zopb-open-source": IsZopbOpenSource,
  "fix-agent-errors": FixAgentErrors,
  "ai-agent-workflows": AIAgentWorkflows,
  "ai-agent-productivity": AIAgentProductivity,
  "ai-teammates-vs-ai-chatbots": AITeammatesVsAIChatbots,
  "ai-workspace-vs-chat": AIWorkspaceVsChat,
  "install-zopb-vps": InstallZopbVPS,
  "import-hermes-agents": ImportHermesAgents,
  "import-grok-bot-agents": ImportGrokBotAgents,
  "ai-agents-examples": AIAgentsExamples,
  "ai-agents-vs-agentic-ai": AIAgentsVsAgenticAI,
  "agentic-ai-definition": AgenticAIDefinition,
  "what-are-ai-agents": WhatAreAIAgents,
  "zopb-101": Zopb101,
  "zopb-hosted-servers": ZopbHostedServers,
  "zopb-marketplace": ZopbMarketplace,
  "wtf-is-zopb": WtfIsZopb,
};
