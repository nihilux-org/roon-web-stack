import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type AudioInputCommandExecutor = Mock;

export const audioInputCommandExecutor: AudioInputCommandExecutor = executor;

void vi.mock("./audio-input-command-executor", () => ({
  executor,
}));
