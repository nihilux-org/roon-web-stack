import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type PlayFromHereCommandExecutorMock = Mock;

export const playFromHereCommandExecutorMock: PlayFromHereCommandExecutorMock = executor;

void vi.mock("./play-from-here-command-executor", () => ({
  executor,
}));
