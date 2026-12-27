"use client";

import { useEffect } from "react";
import { clinicTool, type clinicInfo } from "@/lib/clinic-tool";

type Details = ReturnType<typeof clinicInfo>;
type ModelContext = {
  registerTool: (
    tool: typeof clinicTool & { execute: () => Details },
    options: { signal: AbortSignal },
  ) => void | Promise<void>;
  unregisterTool?: (name: string) => void;
};

// WebMCP moved from navigator to document. Support both browser implementations.
function contextOf(host: (Document | Navigator) & { modelContext?: ModelContext }) {
  return host.modelContext;
}

export default function ClinicTool({ details }: { details: Details }) {
  useEffect(() => {
    const context = contextOf(document) ?? contextOf(navigator);
    if (!context?.registerTool) return;

    const controller = new AbortController();
    const { signal } = controller;
    async function register() {
      try {
        await context?.registerTool({ ...clinicTool, execute: () => details }, { signal });
      } catch {
        if (!signal.aborted) console.warn("WebMCP clinic tool registration was unavailable.");
      }
    }
    void register();
    return () => {
      controller.abort();
      context.unregisterTool?.(clinicTool.name);
    };
  }, [details]);

  return null;
}
