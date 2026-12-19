import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type MuteGroupedZoneCommandExecutorMock = Mock;

export const muteGroupedZoneCommandExecutorMock: MuteGroupedZoneCommandExecutorMock = executor;

void vi.mock("./mute-grouped-zone-command-executor", () => ({
  executor,
}));
