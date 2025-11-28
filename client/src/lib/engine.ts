import { z } from "zod";

// Ported from app.py
export type PatternType = "monolith" | "microservices" | "serverless" | "event-driven";

interface Pattern {
  name: PatternType;
  tags: string[];
}

const PATTERNS: Pattern[] = [
  { name: "monolith", tags: ["small", "low-scale"] },
  { name: "microservices", tags: ["scale", "flexibility"] },
  { name: "serverless", tags: ["spiky", "cost-sensitive"] },
  { name: "event-driven", tags: ["async", "high-throughput"] },
];

export interface ArchitectureInput {
  expectedDailyUsers: number;
  concurrentUploads: number;
  needsAsync: boolean;
  constraints: {
    budget: "low" | "medium" | "high";
    dataResidency: boolean;
  };
}

export interface ArchitectureResult {
  scores: { name: PatternType; score: number }[];
  topPattern: PatternType;
  components: string[];
  risks: string[];
}

const COMPONENT_MAP: Record<PatternType, string[]> = {
  microservices: [
    "API Gateway",
    "Auth Service",
    "User Service",
    "Object Storage",
    "Message Queue",
    "Worker Pool",
    "RDS",
    "Redis",
  ],
  serverless: ["API Gateway", "Auth", "S3", "Lambda", "DynamoDB", "CloudFront"],
  "event-driven": [
    "API Gateway",
    "Producer",
    "Message Queue",
    "Consumer Workers",
    "Data Lake",
  ],
  monolith: ["Single Deployable", "RDBMS"],
};

export function calculateArchitecture(input: ArchitectureInput): ArchitectureResult {
  const scores = PATTERNS.map((p) => {
    let s = 0;
    if (input.expectedDailyUsers > 10000 && p.tags.includes("scale")) s += 3;
    if (input.concurrentUploads > 1000 && p.tags.includes("spiky")) s += 3;
    if (input.constraints.budget === "low" && p.tags.includes("cost-sensitive")) s += 2;
    if (input.needsAsync && p.tags.includes("async")) s += 2;
    return { name: p.name, score: s };
  });

  // Sort by score desc
  scores.sort((a, b) => b.score - a.score);

  const topPattern = scores[0].name;

  const risks: string[] = [];
  if (input.constraints.dataResidency) {
    risks.push("Ensure cloud region matches data residency requirement");
  }

  return {
    scores,
    topPattern,
    components: COMPONENT_MAP[topPattern],
    risks,
  };
}
