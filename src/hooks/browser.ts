"use client";

import { useEffect, useState, useSyncExternalStore } from "react"
import { UAParser } from "ua-parser-js"

export interface DeviceInfo {
  isReady: boolean;
  browserName?: string;
  engineName?: string;
  osName?: string;
  isMobile: boolean;
  isWebkit: boolean;
}

const SERVER_SNAPSHOT: DeviceInfo = {
  isReady: false,
  isMobile: false,
  isWebkit: false,
};

let cachedClientSnapshot: DeviceInfo | null = null;
const emptySubscribe = () => () => {};

function getClientSnapshot(): DeviceInfo {
  if (cachedClientSnapshot) return cachedClientSnapshot;

  const parser = new UAParser(navigator.userAgent);
  const browser = parser.getBrowser();
  const engine = parser.getEngine();
  const os = parser.getOS();
  const device = parser.getDevice();

  cachedClientSnapshot = {
    isReady: true,
    browserName: browser.name,
    engineName: engine.name,
    osName: os.name,
    isMobile: device.type === 'mobile' || device.type === 'tablet',
    isWebkit: engine.name === "WebKit"
  };

  return cachedClientSnapshot;
}

export function useDeviceInfo(): DeviceInfo {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, () => SERVER_SNAPSHOT);
}
