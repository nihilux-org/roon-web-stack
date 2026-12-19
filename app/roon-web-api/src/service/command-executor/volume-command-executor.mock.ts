import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type VolumeCommandExecutorMock = Mock;

export const volumeCommandExecutorMock: VolumeCommandExecutorMock = executor;

void vi.mock("./volume-command-executor", () => ({
  executor,
}));
