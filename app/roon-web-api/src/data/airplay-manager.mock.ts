import { vi } from "bun:test";
import { AirplayImage } from "@nihilux/roon-web-model";

type Mock = ReturnType<typeof vi.fn>;

const isAirplayZone: Mock = vi.fn();
const transferAirplayZone: Mock = vi.fn();
const start: Mock = vi.fn();
const stop: Mock = vi.fn();
const updateMetadata: Mock = vi.fn();
const isAirplayImageKey: Mock = vi.fn();

export interface AirplayManagerMock {
  isAirplayZone: Mock;
  isAirplayImageKey: Mock;
  transferAirplayZone: Mock;
  image: AirplayImage | undefined;
  start: Mock;
  stop: Mock;
  updateMetadata: Mock;
}

export const airplayManagerMock: AirplayManagerMock = {
  isAirplayZone,
  isAirplayImageKey,
  start,
  stop,
  updateMetadata,
  transferAirplayZone,
  image: undefined,
};

void vi.mock("./airplay-manager", () => ({
  airplayManager: airplayManagerMock,
}));
