import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const retryDecorator: Mock = vi.fn();

export interface RetryMock {
  retryDecorator: Mock;
}

export const retryMock: RetryMock = {
  retryDecorator,
};

void vi.mock("ts-retry-promise", () => retryMock);
