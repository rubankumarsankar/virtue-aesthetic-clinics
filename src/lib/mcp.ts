import { LATEST_PROTOCOL_VERSION } from "@modelcontextprotocol/sdk/types.js";
import { clinic } from "@/data/site";
import { clinicTool } from "@/lib/clinic-tool";
import { absoluteUrl } from "@/lib/seo";

export const serverInfo = { name: "virtue-aesthetic-clinic", title: clinic.name, version: "1.0.0" };

export const serverCard = {
  $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
  version: "1.0",
  name: serverInfo.name,
  protocolVersion: LATEST_PROTOCOL_VERSION,
  serverInfo,
  description: clinicTool.description,
  transport: { type: "streamable-http", endpoint: absoluteUrl("/mcp") },
  capabilities: { tools: { listChanged: true } },
  authentication: { required: false },
  tools: [clinicTool],
};
