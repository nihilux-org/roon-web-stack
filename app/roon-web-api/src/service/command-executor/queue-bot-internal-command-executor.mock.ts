import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const internalExecutor: Mock = vi.fn();

export type QueueBotInternalCommandExecutorMock = Mock;

export const queueBotInternalCommandExecutorMock: QueueBotInternalCommandExecutorMock = internalExecutor;

void vi.mock("./queue-bot-internal-command-executor", () => ({
  internalExecutor,
}));
