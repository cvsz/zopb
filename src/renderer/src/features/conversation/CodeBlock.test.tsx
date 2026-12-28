import { render, waitFor } from "@solidjs/testing-library";
import { CodeBlock } from "@zopb/ui/features/conversation/CodeBlock";
import { createSignal } from "solid-js";
import { expect, it } from "vitest";

it("places one streaming caret on the final code line and removes it when streaming ends", async () => {
  const [source, setSource] = createSignal("first");
  const [streaming, setStreaming] = createSignal(true);
  const { container } = render(() => (
    <CodeBlock block={{ type: "code", language: "text", code: source() }} streaming={streaming()} canWrap={false} />
  ));
  const lines = () => [...container.querySelectorAll("code > span")];
  const active = () => [...container.querySelectorAll("[data-code-streaming-line]")];

  await waitFor(() => expect(active()).toHaveLength(1));
  expect(active()[0]?.textContent).toContain("first");
  expect(active()[0]?.querySelectorAll("[aria-hidden=true]")).toHaveLength(2);
  setSource("first\n\nthird");
  await waitFor(() => expect(lines()).toHaveLength(3));
  await waitFor(() => expect(active()[0]?.textContent).toContain("third"));
  expect(active()).toHaveLength(1);
  expect(active()[0]?.querySelectorAll("[aria-hidden=true]")).toHaveLength(2);

  setStreaming(false);
  await waitFor(() => expect(active()).toHaveLength(0));
  expect(lines()).toHaveLength(3);
});
