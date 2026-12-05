import { defineMessages } from "../../../message";

export const messages = defineMessages("status.messaging", {
  "status.messaging.working": "Working on it…",
  "status.messaging.queued": "Waiting for an earlier request to finish. The answer comes here.",
  "status.messaging.busy": "Too many requests are waiting. Try again later.",
  "status.messaging.failed": "Zopb could not finish this request. The Zopb host has the details.",
  "status.messaging.noAnswer": "Zopb finished without a written answer.",
  "status.messaging.noAgent": "No agent can answer here yet. Add the Slack Orchestrator in Zopb.",
  "status.messaging.delegated": "A teammate is working on it. The answer comes here.",
  "status.messaging.delegatedBehindOtherWork":
    "A teammate starts on it after it finishes its current work. The answer comes here.",
  "status.messaging.delegatedTo": "Teammate {agent} is working on it. The answer comes here.",
  "status.messaging.delegatedToBusy":
    "Teammate {agent} starts on it after it finishes its current work. The answer comes here.",
  "status.messaging.stopped": "Stopped.",
  "status.messaging.stop": "Stop",
  "status.messaging.approvalTitle": "Zopb asks for approval to continue.",
  "status.messaging.approvalTitleTeammate": "Teammate {agent} asks for approval to continue.",
  "status.messaging.approvalCommand": "Run a command",
  "status.messaging.approvalFileChange": "Change files",
  "status.messaging.approvalPermissions": "Get more permissions",
  "status.messaging.approve": "Approve",
  "status.messaging.deny": "Deny",
  "status.messaging.approvedBy": "Approved by {user}.",
  "status.messaging.deniedBy": "Denied by {user}.",
  "status.messaging.answeredOnHost": "Answered on the Zopb host.",
  "status.messaging.requestInactive": "This request is no longer active.",
  "status.messaging.onlyRequester": "Only {user} can do this. The Zopb host can also answer.",
  "status.messaging.hostOnly": "Only the Zopb host can answer this request.",
  "status.messaging.filesSkipped": "Some files were not sent: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Answers in Slack and asks the team",
  "status.messaging.discordNoAgent": "No agent can answer here yet. Add the Discord Orchestrator in Zopb.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Answers in Discord and asks the team",
  "status.messaging.integrationsSection": "Integrations",
  "status.messaging.signInReceived": "Zopb received the Slack install. You can close this tab.",
  "status.messaging.signInUnknown": "Zopb did not start this Slack install. Start it again in Zopb.",
  "status.messaging.telegramNoAgent":
    "No agent can answer here yet. In Zopb, open Marketplace > Apps > Telegram and click Add agent.",
  "status.messaging.telegramLinked":
    "Zopb is connected to this chat. Mention {bot} or reply to a message of Zopb to ask the agents.",
  "status.messaging.telegramNotLinked":
    "Zopb is not connected to this chat. To connect it, open the Zopb app, go to Marketplace → Apps → Telegram, and select Add to a group or Open a direct chat.",
  "status.messaging.telegramLinkTaken":
    "Another Zopb account is connected to this chat. To connect it to your Zopb, first disconnect it in the other account: Marketplace → Apps → Telegram → Disconnect.",
  "status.messaging.telegramLinkLimit":
    "This Zopb server has the maximum number of Telegram chats. To connect this chat, disconnect a different chat in Zopb: Marketplace → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "This link expired or was already used. In Zopb, go to Marketplace → Apps → Telegram and select Open a direct chat or Add to a group again.",
  "status.messaging.telegramLinkFailed":
    "Zopb could not connect this chat. Wait a few minutes. Then, in Zopb, go to Marketplace → Apps → Telegram and select Add to a group or Open a direct chat again.",
  "status.messaging.telegramLinkRefusedGroup":
    "Zopb could not connect this group. Possible causes: the link expired, the Zopb server has the maximum number of chats, or a different Zopb account is connected to this group. In Zopb, go to Marketplace → Apps → Telegram and select Add to a group again.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Answers in Telegram and asks the team",
  "status.messaging.whatsappNoAgent": "No agent can answer here yet. Add the WhatsApp Orchestrator in Zopb.",
  "status.messaging.whatsappApprovalMenu": "Reply 1 to approve or 2 to deny.",
  "status.messaging.whatsappStopMenu": "Reply stop to stop.",
  "status.messaging.whatsappPairingCode":
    "This number answers only people that its owner allowed. Give the owner this code: {code}",
  "status.messaging.whatsappPairingApproved": "You can now send requests to this number.",
  "status.messaging.whatsappOwnChat": "Message yourself",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Zopb is connected*\n\nWrite here to ask your agents. The WhatsApp Orchestrator answers, or gives the work to the right agent.\n\nSend *stop* to stop a request.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Zopb is connected*\n\nThe people you allow in Zopb can now write to this number. A new person gets a code: approve it in Zopb under Requests.\n\nSend *stop* to stop a request.",
  "status.messaging.whatsappOtherZopb":
    "Another Zopb is linked to this WhatsApp number, so you can get two answers. To fix this, open Linked devices in WhatsApp on your phone and log out the Zopb that you do not use.",
  "status.messaging.whatsappPaused":
    "Zopb stopped answering here for 10 minutes: too many messages came in a short time. If another Zopb is linked to this number, open Linked devices in WhatsApp on your phone and log out the Zopb that you do not use.",
  "status.messaging.whatsappNotDelivered": "WhatsApp did not accept this answer, so the person did not get it.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp did not accept all of this answer, so the person got only a part of it.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Answers in WhatsApp and asks the team",
});
