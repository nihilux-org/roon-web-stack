import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const fetch: Mock = vi.fn();

export interface ImageFetcherMock {
  fetch: Mock;
}

export const imageFetcherMock: ImageFetcherMock = {
  fetch,
};

void vi.mock("./image-fetcher", () => ({
  imageFetcher: imageFetcherMock,
}));
