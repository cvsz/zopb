import { createSignal } from "solid-js";

interface DevWorktree {
  readonly branch: string | null;
  readonly color: string;
}

const [worktree, setWorktree] = createSignal<DevWorktree | null>(null);

const hot = import.meta.hot;
if (hot) {
  const apply = (next: DevWorktree) => {
    setWorktree(next);
    document.documentElement.style.setProperty("--zopb-logo-dev", next.color);
  };
  hot.on("zopb:dev-worktree", apply);
  hot.send("zopb:dev-worktree-request");
  hot.dispose(() => hot.off("zopb:dev-worktree", apply));
}

export const devWorktree = worktree;
