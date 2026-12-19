import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const dispatch: Mock = vi.fn();
const dispatchInternal: Mock = vi.fn();

export interface CommandDispatcherMock {
  dispatch: Mock;
  dispatchInternal: Mock;
}

export const commandDispatcherMock: CommandDispatcherMock = {
  dispatch,
  dispatchInternal,
};

void vi.mock("./command-dispatcher", () => ({
  commandDispatcher: commandDispatcherMock,
}));
