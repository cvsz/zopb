import type { AgentTask } from "@zopb/contracts/ipc";
import Check from "lucide-react-native/icons/check";
import Circle from "lucide-react-native/icons/circle";
import X from "lucide-react-native/icons/x";
import { View } from "react-native";
import { useCSSVariable } from "uniwind";

export function AgentTaskMark({ task }: { task: AgentTask }) {
  const muted = String(useCSSVariable("--zopb-text-grouped-secondary"));
  const accent = String(useCSSVariable("--zopb-accent-text"));
  const success = String(useCSSVariable("--zopb-success-text"));
  const danger = String(useCSSVariable("--zopb-danger-text"));
  return (
    <View
      className="size-4 items-center justify-center"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {task.state === "running" ? (
        <View className="size-2 rounded-full" style={{ backgroundColor: accent }} />
      ) : task.state === "queued" || task.outcome === null ? (
        <Circle color={muted} size={14} />
      ) : task.outcome === "completed" ? (
        <Check color={success} size={16} />
      ) : (
        <X color={danger} size={16} />
      )}
    </View>
  );
}
