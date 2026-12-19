import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type MuteCommandExecutorMock = Mock;

export const muteCommandExecutorMock: MuteCommandExecutorMock = executor;

void vi.mock("./mute-command-executor", () => ({
  executor,
}));
