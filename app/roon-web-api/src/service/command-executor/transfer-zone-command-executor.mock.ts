import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type TransferZoneCommandExecutorMock = Mock;

export const transferZoneCommandExecutorMock: TransferZoneCommandExecutorMock = executor;

void vi.mock("./transfer-zone-command-executor", () => ({
  executor,
}));
