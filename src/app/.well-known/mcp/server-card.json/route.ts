import { serverCard } from "@/lib/mcp";

export function GET() {
  return Response.json(serverCard);
}
