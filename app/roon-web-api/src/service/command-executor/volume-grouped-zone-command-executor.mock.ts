import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type VolumeGroupedZoneCommandExecutorMock = Mock;

export const volumeGroupedZoneCommandExecutorMock: VolumeGroupedZoneCommandExecutorMock = executor;

void vi.mock("./volume-grouped-zone-command-executor", () => ({
  executor,
}));
