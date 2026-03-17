import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { agents } from "@/lib/agent-registry";

const features = [
  {
    title: "Sense-Think-Act",
    description:
      "Every agent follows a clean lifecycle: sense health data, think with an LLM, act on the decision. Predictable, testable, composable.",
    gradient: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    title: "500+ Devices",
    description:
      "Powered by Spike MCP. Connect Oura, Whoop, Apple Watch, Garmin, Fitbit, Dexcom, and hundreds more. One unified data layer.",
    gradient: "from-blue-500/20 to-blue-500/5",
  },
  {
    title: "Swap LLMs",
    description:
      "Default to Claude, swap to GPT-4 or Gemini with a single config change. No agent code changes required.",
    gradient: "from-purple-500/20 to-purple-500/5",
  },
];

const categoryColors: Record<string, string> = {
  sleep: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  stress: "bg-red-500/10 text-red-400 border-red-500/20",
  fitness: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  nutrition: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  productivity: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  recovery: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function HomePage() {
  const topAgents = agents.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,197,94,0.12),transparent)]" />
        <div className="container relative py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              8 agents available
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Deploy Health AI Agents{" "}
              <span className="text-primary">in Minutes</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
              Pre-built agent templates for sleep coaching, burnout detection,
              recovery optimization, and more. Connect 500+ wearable devices.
              Powered by Spike MCP.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/agents">
                <Button size="lg">Browse Agents</Button>
              </Link>
              <Link href="/agents">
                <Button variant="outline" size="lg">
                  View Docs
                </Button>
              </Link>
            </div>
          </div>

          {/* Code preview */}
          <div className="mx-auto mt-16 max-w-2xl">
            <div className="rounded-lg border bg-card p-1">
              <div className="flex items-center gap-2 border-b px-4 py-2">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-muted-foreground">
                  quickstart.ts
                </span>
              </div>
              <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
                <code>
                  <span className="text-purple-400">import</span>
                  {" { SleepCoachAgent } "}
                  <span className="text-purple-400">from</span>
                  <span className="text-emerald-400">
                    {' "@agentkit/sleep-coach"'}
                  </span>
                  {"\n\n"}
                  <span className="text-purple-400">const</span>
                  {" agent = "}
                  <span className="text-purple-400">new</span>
                  {" SleepCoachAgent({\n"}
                  {"  spikeMcpUrl: process.env."}
                  <span className="text-cyan-400">SPIKE_MCP_URL</span>
                  {",\n"}
                  {"  llmApiKey: process.env."}
                  <span className="text-cyan-400">ANTHROPIC_API_KEY</span>
                  {",\n})\n\n"}
                  <span className="text-purple-400">await</span>
                  {" agent.run()"}
                  <span className="text-muted-foreground">
                    {" // sense -> think -> act"}
                  </span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Built for Developers
          </h2>
          <p className="text-muted-foreground">
            Every agent follows the same architecture. Learn one, deploy them
            all.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="relative overflow-hidden border-border/50"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient}`}
              />
              <CardHeader className="relative">
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative">
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Top Agents Preview */}
      <section className="border-t">
        <div className="container py-24">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold tracking-tight">
                Popular Agents
              </h2>
              <p className="text-muted-foreground">
                Most deployed templates this month.
              </p>
            </div>
            <Link href="/agents">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topAgents.map((agent) => (
              <Link key={agent.id} href={`/agents/${agent.slug}`}>
                <Card className="group h-full transition-colors hover:border-primary/50">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={categoryColors[agent.category] ?? ""}
                      >
                        {agent.category}
                      </Badge>
                      <span className="text-lg font-bold text-primary">
                        ${agent.price}
                      </span>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {agent.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {agent.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t">
        <div className="container py-24">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border bg-card p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
            <div className="relative">
              <h2 className="mb-4 text-3xl font-bold tracking-tight">
                Start Building Today
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
                Deploy a health AI agent in under 5 minutes. One npm install,
                two environment variables, and you are live.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link href="/agents">
                  <Button size="lg">Browse Marketplace</Button>
                </Link>
                <Button variant="outline" size="lg">
                  Bundle All Agents - $199
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
