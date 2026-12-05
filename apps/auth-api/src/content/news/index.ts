import type { ArticleBody } from "../body";
import { ChannelsPutAgentsInOneRoom } from "./channels-put-agents-in-one-room";
import { EveryAgentGetsAWorkspace } from "./every-agent-gets-a-workspace";
import { IntroducingZopb } from "./introducing-zopb";
import { NearIntentsPayments } from "./near-intents-payments";
import { OneAgentManyProviders } from "./one-agent-many-providers";
import { RoutinesGiveAnAgentASchedule } from "./routines-give-an-agent-a-schedule";
import { RunTheTeamServerYourself } from "./run-the-team-server-yourself";
import { WhatGetsRedactedBeforeItLeaves } from "./what-gets-redacted-before-it-leaves";
import { YourWorkStaysOnYourComputer } from "./your-work-stays-on-your-computer";
import { ZopbReferralProgram } from "./zopb-referral-program";

export const NEWS_ARTICLE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "near-intents-payments": NearIntentsPayments,
  "introducing-zopb": IntroducingZopb,
  "your-work-stays-on-your-computer": YourWorkStaysOnYourComputer,
  "one-agent-many-providers": OneAgentManyProviders,
  "channels-put-agents-in-one-room": ChannelsPutAgentsInOneRoom,
  "routines-give-an-agent-a-schedule": RoutinesGiveAnAgentASchedule,
  "every-agent-gets-a-workspace": EveryAgentGetsAWorkspace,
  "run-the-team-server-yourself": RunTheTeamServerYourself,
  "what-gets-redacted-before-it-leaves": WhatGetsRedactedBeforeItLeaves,
  "zopb-referral-program": ZopbReferralProgram,
};
