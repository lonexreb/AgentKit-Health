"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { agents, categories } from "@/lib/agent-registry";

const categoryColors: Record<string, string> = {
  sleep: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  stress: "bg-red-500/10 text-red-400 border-red-500/20",
  fitness: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  nutrition: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  productivity: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  recovery: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function AgentCatalogPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? agents
      : agents.filter((a) => a.category === activeCategory);

  return (
    <div className="container py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          Agent Marketplace
        </h1>
        <p className="text-muted-foreground">
          Browse pre-built health AI agent templates. Each one deploys in under 5
          minutes.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={activeCategory === cat.value ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(cat.value)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Agent Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((agent) => (
          <Link key={agent.id} href={`/agents/${agent.slug}`}>
            <Card className="group flex h-full flex-col transition-colors hover:border-primary/50">
              {/* Card visual header */}
              <div className="relative h-32 overflow-hidden rounded-t-lg border-b bg-gradient-to-br from-muted to-background">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(34,197,94,0.08),transparent)]" />
                <div className="flex h-full items-center justify-center">
                  <span className="text-3xl font-bold text-muted-foreground/30">
                    {agent.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between">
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

              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {agent.description}
                </p>
              </CardContent>

              <CardFooter>
                <div className="flex flex-wrap gap-1">
                  {agent.dataRequirements.slice(0, 3).map((req) => (
                    <Badge key={req} variant="secondary" className="text-xs">
                      {req}
                    </Badge>
                  ))}
                  {agent.dataRequirements.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{agent.dataRequirements.length - 3}
                    </Badge>
                  )}
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
