import { createElement, FolderOpen, RefreshCw, Rss } from "lucide";

const serviceIcons = {
  OpenList: FolderOpen,
  FreshRSS: Rss,
  Syncthing: RefreshCw,
};

export type ServiceName = keyof typeof serviceIcons;

export function serviceIcon(service: ServiceName): SVGElement {
  return createElement(serviceIcons[service], { "aria-hidden": "true" });
}
