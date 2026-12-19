import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type SharedConfigCommandExecutor = Mock;

export const sharedConfigCommandExecutor: SharedConfigCommandExecutor = executor;

void vi.mock("./shared-config-command-executor", () => ({
  executor,
}));
