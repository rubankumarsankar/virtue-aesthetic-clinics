import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { clinicInfo, clinicTool } from "@/lib/clinic-tool";
import { serverInfo } from "@/lib/mcp";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import { publicClinic } from "@/lib/settings";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin !== null && origin !== new URL(siteConfig.url).origin) {
    return new Response(null, { status: 403 });
  }

  // Stateless requests share neither sessions nor browser credentials.
  const server = new McpServer(serverInfo);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
    maxRequestBodySize: 16 * 1024,
  });
  const { name, description, annotations } = clinicTool;
  server.registerTool(name, { description, annotations, inputSchema: z.strictObject({}) }, async () => {
    const details = clinicInfo(await publicClinic(), absoluteUrl("/contact"));
    return { content: [{ type: "text", text: JSON.stringify(details) }], structuredContent: details };
  });

  try {
    await server.connect(transport);
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}
