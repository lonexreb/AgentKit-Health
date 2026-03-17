import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { agents, getAgentBySlug } from "@/lib/agent-registry";

const categoryColors: Record<string, string> = {
  sleep: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  stress: "bg-red-500/10 text-red-400 border-red-500/20",
  fitness: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  nutrition: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  productivity: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  recovery: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export default function AgentDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const agent = getAgentBySlug(params.slug);

  if (!agent) {
    notFound();
  }

  const codeSnippet = `import { ${agent.name.replace(/\s/g, "")}Agent } from "@agentkit/${agent.slug}"

const agent = new ${agent.name.replace(/\s/g, "")}Agent({
  spikeMcpUrl: process.env.SPIKE_MCP_URL,
  llmApiKey: process.env.ANTHROPIC_API_KEY,
  userId: "user_123",
  triggers: { schedule: "0 8 * * *" },
})

await agent.run() // sense -> think -> act`;

  return (
    <div className="container py-12">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/agents" className="hover:text-foreground">
          Agents
        </Link>
        <span>/</span>
        <span className="text-foreground">{agent.name}</span>
      </div>

      <div className="grid gap-12 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Header visual */}
          <div className="relative mb-8 h-48 overflow-hidden rounded-xl border bg-gradient-to-br from-muted to-background">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(34,197,94,0.1),transparent)]" />
            <div className="flex h-full items-center justify-center">
              <span className="text-6xl font-bold text-muted-foreground/20">
                {agent.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
            </div>
          </div>

          <div className="mb-4 flex items-center gap-3">
            <Badge
              variant="outline"
              className={categoryColors[agent.category] ?? ""}
            >
              {agent.category}
            </Badge>
          </div>

          <h1 className="mb-4 text-4xl font-bold tracking-tight">
            {agent.name}
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            {agent.description}
          </p>

          {/* Data requirements */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Data Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {agent.dataRequirements.map((req) => (
                  <Badge key={req} variant="secondary">
                    {req}
                  </Badge>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                All data is fetched automatically through Spike MCP. Connect any
                of 500+ supported wearable devices.
              </p>
            </CardContent>
          </Card>

          {/* Code snippet */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Start</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 rounded-lg border bg-background p-1">
                <div className="flex items-center gap-2 border-b px-4 py-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                  <span className="ml-2 text-xs text-muted-foreground">
                    setup.ts
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
                  <code className="text-muted-foreground">{codeSnippet}</code>
                </pre>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <span className="font-mono text-foreground">1.</span>{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5">
                    npm install @agentkit/{agent.slug}
                  </code>
                </p>
                <p>
                  <span className="font-mono text-foreground">2.</span> Set{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5">
                    SPIKE_MCP_URL
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5">
                    ANTHROPIC_API_KEY
                  </code>
                </p>
                <p>
                  <span className="font-mono text-foreground">3.</span> Run the
                  agent
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div>
          <div className="sticky top-24">
            <Card>
              <CardHeader>
                <div className="mb-2 text-sm text-muted-foreground">
                  One-time purchase
                </div>
                <CardTitle className="text-4xl font-bold text-primary">
                  ${agent.price}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" size="lg">
                  Deploy Agent
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  Live Preview
                </Button>
                <div className="space-y-3 border-t pt-4 text-sm text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>License</span>
                    <span className="text-foreground">Commercial</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Updates</span>
                    <span className="text-foreground">Lifetime</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Support</span>
                    <span className="text-foreground">GitHub Issues</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>LLM</span>
                    <span className="text-foreground">Claude / GPT / Gemini</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent className="pt-6">
                <p className="mb-3 text-sm font-medium">
                  Want all 8 agents?
                </p>
                <p className="mb-4 text-sm text-muted-foreground">
                  Get the complete bundle for $199 (one-time) or $29/mo.
                </p>
                <Link href="/agents">
                  <Button variant="outline" className="w-full" size="sm">
                    View Bundle
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
