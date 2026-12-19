import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const build: Mock = vi.fn();

export interface QueueManagerFactoryMock {
  build: Mock;
}

export const queueManagerFactoryMock: QueueManagerFactoryMock = {
  build,
};

void vi.mock("./queue-manager.ts", () => ({
  queueManagerFactory: {
    build,
  },
}));
