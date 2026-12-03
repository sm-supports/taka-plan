import { describe, expect, it } from "vitest";
import { serviceWorkerContainer, serviceWorkerUrl } from "./serviceWorker";

describe("serviceWorkerUrl", () => {
  it("puts the build id in the worker URL, dev when unknown", () => {
    expect(serviceWorkerUrl("abc 1")).toBe("/sw.js?v=abc%201");
    expect(serviceWorkerUrl(undefined)).toBe("/sw.js?v=dev");
    expect(serviceWorkerUrl("  ")).toBe("/sw.js?v=dev");
  });
});

describe("serviceWorkerContainer", () => {
  it("returns the container when the browser offers one", () => {
    const container = { register: () => Promise.resolve() } as unknown as ServiceWorkerContainer;
    expect(serviceWorkerContainer({ serviceWorker: container })).toBe(container);
  });

  it("returns null when there is no service worker support", () => {
    expect(serviceWorkerContainer({})).toBeNull();
    expect(serviceWorkerContainer(undefined)).toBeNull();
  });

  it("returns null instead of throwing when the browser refuses access (storage blocked, e.g. in another site's frame)", () => {
    const nav = {};
    Object.defineProperty(nav, "serviceWorker", {
      enumerable: true,
      get() {
        throw new DOMException("The operation is insecure.", "SecurityError");
      },
    });
    expect(() => serviceWorkerContainer(nav)).not.toThrow();
    expect(serviceWorkerContainer(nav)).toBeNull();
  });
});
