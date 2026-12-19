import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type GroupCommandExecutorMock = Mock;

export const groupCommandExecutorMock: GroupCommandExecutorMock = executor;

void vi.mock("./group-command-executor", () => ({
  executor,
}));
