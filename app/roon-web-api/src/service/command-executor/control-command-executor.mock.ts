import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const executor: Mock = vi.fn();

export type ControlExecutorMock = Mock;

export const controlExecutorMock: ControlExecutorMock = executor;

void vi.mock("./control-command-executor", () => ({
  executor,
}));
