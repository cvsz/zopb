import type { ComputerUseState, MacPermissionId } from "@zopb/contracts/ipc";
import { onCleanup } from "solid-js";
import type { Meta, StoryObj } from "storybook-solidjs-vite";
import { ComputerUseSetup } from "../src/features/computer-use/ComputerUseSetup";
import { createMockZopb } from "./mock-zopb";

function permissions(granted: readonly MacPermissionId[]): ComputerUseState["permissions"] {
  return (["screen-recording", "accessibility"] as const).map((id) => ({ id, granted: granted.includes(id) }));
}

const permissionsRequired: ComputerUseState = {
  status: "permissions-required",
  permissions: permissions([]),
  message: null,
};

function MockedSetup(props: { state?: ComputerUseState; error?: Error; loading?: boolean }) {
  const previousApi = window.zopb;
  const mock = createMockZopb();
  mock.api.computerUse.getState = props.loading
    ? () => new Promise(() => undefined)
    : props.error
      ? async () => {
          throw props.error;
        }
      : async () => props.state ?? permissionsRequired;
  window.zopb = mock.api;
  onCleanup(() => {
    mock.dispose();
    window.zopb = previousApi;
  });
  return (
    <main class="foundation-story foundation-interaction-stage">
      <ComputerUseSetup variant="compact" />
    </main>
  );
}

const meta = {
  title: "Settings/ComputerUseSetup",
  component: ComputerUseSetup,
  parameters: { layout: "fullscreen", a11y: { test: "error" } },
} satisfies Meta<typeof ComputerUseSetup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PermissionsRequired: Story = {
  render: () => <MockedSetup />,
  args: { variant: "compact" },
};

export const PartlyGranted: Story = {
  render: () => <MockedSetup state={{ ...permissionsRequired, permissions: permissions(["screen-recording"]) }} />,
  args: { variant: "compact" },
};

export const Ready: Story = {
  render: () => (
    <MockedSetup
      state={{ status: "ready", permissions: permissions(["screen-recording", "accessibility"]), message: null }}
    />
  ),
  args: { variant: "compact" },
};

export const RestartRequired: Story = {
  render: () => (
    <MockedSetup
      state={{
        status: "restart-required",
        permissions: permissions(["screen-recording", "accessibility"]),
        message: null,
      }}
    />
  ),
  args: { variant: "compact" },
};

export const Loading: Story = {
  render: () => <MockedSetup loading />,
  args: { variant: "compact" },
};

export const DriverMissing: Story = {
  render: () => (
    <MockedSetup
      state={{
        status: "driver-missing",
        permissions: permissions([]),
        message: "This build of Zopb carries no Computer Use driver.",
      }}
    />
  ),
  args: { variant: "compact" },
};

export const ReadyWithoutPermissions: Story = {
  render: () => <MockedSetup state={{ status: "ready", permissions: [], message: null }} />,
  args: { variant: "compact" },
};

export const ReadyWithoutInput: Story = {
  render: () => (
    <MockedSetup
      state={{
        status: "ready",
        permissions: [],
        message:
          "On this desktop, Zopb cannot type or click in other apps. For tasks on websites, ask the agent to use the Zopb browser.",
      }}
    />
  ),
  args: { variant: "compact" },
};

export const Failure: Story = {
  render: () => <MockedSetup error={new Error("Zopb could not check Computer Use.")} />,
  args: { variant: "compact" },
};
