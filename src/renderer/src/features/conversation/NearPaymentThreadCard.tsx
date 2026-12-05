import type { AgentMessage } from "@zopb/ui/data";
import { NearPaymentRecordCard } from "@zopb/ui/features/vault/NearPaymentRecordCard";
import { useConversationViewScope } from "./conversation-scope";

export function useThreadNearPaymentCard() {
  const { openExternalMessageUrl } = useConversationViewScope();
  return (message: AgentMessage) => {
    const payment = message.nearPayment;
    if (!payment) return undefined;
    return <NearPaymentRecordCard payment={payment} onOpenLink={(url) => void openExternalMessageUrl(url)} />;
  };
}
