import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const start: Mock = vi.fn();
const watchQueue: Mock = vi.fn();

export interface QueueBotMock {
  start: Mock;
  watchQueue: Mock;
}

export const queueBotMock: QueueBotMock = {
  start,
  watchQueue,
};

void vi.mock("./queue-bot-manager", () => ({
  queueBot: queueBotMock,
}));
