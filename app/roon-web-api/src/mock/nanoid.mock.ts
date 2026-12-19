import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const nanoid: Mock = vi.fn();

export type NanoidMock = Mock;

export const nanoidMock: NanoidMock = nanoid;

void vi.mock("nanoid", () => ({
  nanoid,
}));
