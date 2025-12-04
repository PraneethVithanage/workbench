
// Ported from app.py and enhanced
export type PatternType = "monolith" | "microservices" | "serverless" | "event-driven";

interface Pattern {
  name: PatternType;
  tags: string[];
  description: string;
}

const PATTERNS: Pattern[] = [
  { 
    name: "monolith", 
    tags: ["small", "low-scale"],
    description: "Single deployable unit - ideal for MVPs and small teams"
  },
  { 
    name: "microservices", 
    tags: ["scale", "flexibility"],
    description: "Distributed services - best for large-scale, multi-team development"
  },
  { 
    name: "serverless", 
    tags: ["spiky", "cost-sensitive"],
    description: "Function-as-a-Service - optimal for variable workloads and cost efficiency"
  },
  { 
    name: "event-driven", 
    tags: ["async", "high-throughput"],
    description: "Message-based architecture - designed for asynchronous, high-volume processing"
  },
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
  rationale: string;
  benefits: string[];
  tradeoffs: string[];
  mermaidDiagram: string;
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

const PATTERN_BENEFITS: Record<PatternType, string[]> = {
  microservices: [
    "Independent scaling of services",
    "Technology diversity per service",
    "Fault isolation and resilience",
    "Parallel development by multiple teams",
  ],
  serverless: [
    "Pay-per-use cost model",
    "Automatic scaling with zero maintenance",
    "Reduced operational overhead",
    "Fast deployment and iteration",
  ],
  "event-driven": [
    "High throughput for async workloads",
    "Loose coupling between components",
    "Easy integration of new consumers",
    "Natural fit for real-time processing",
  ],
  monolith: [
    "Simple deployment and debugging",
    "Lower operational complexity",
    "Easier to maintain with small teams",
    "Fast initial development",
  ],
};

const PATTERN_TRADEOFFS: Record<PatternType, string[]> = {
  microservices: [
    "Complex distributed system debugging",
    "Network latency between services",
    "Higher infrastructure costs",
    "Requires DevOps maturity",
  ],
  serverless: [
    "Cold start latency issues",
    "Vendor lock-in risk",
    "Limited execution time per function",
    "Difficult to test locally",
  ],
  "event-driven": [
    "Eventual consistency challenges",
    "Complex error handling and retries",
    "Message ordering concerns",
    "Debugging distributed flows is hard",
  ],
  monolith: [
    "Difficult to scale individual components",
    "All code deployed together (slower releases)",
    "Technology stack locked for entire app",
    "Can become hard to maintain as it grows",
  ],
};

function generateMermaidDiagram(pattern: PatternType, components: string[]): string {
  let diagram = "graph TD\n";
  diagram += "    User([User/Client]) --> API[API Gateway]\n";
  
  if (pattern === "microservices") {
    diagram += "    API --> Auth[Auth Service]\n";
    diagram += "    API --> User[User Service]\n";
    diagram += "    User --> Storage[(Object Storage)]\n";
    diagram += "    User --> Queue[Message Queue]\n";
    diagram += "    Queue --> Workers[Worker Pool]\n";
    diagram += "    Workers --> DB[(RDS)]\n";
    diagram += "    Auth --> Cache[(Redis)]\n";
  } else if (pattern === "serverless") {
    diagram += "    API --> Auth[Auth Lambda]\n";
    diagram += "    API --> Lambda[Core Lambda Functions]\n";
    diagram += "    Lambda --> S3[(S3 Storage)]\n";
    diagram += "    Lambda --> DDB[(DynamoDB)]\n";
    diagram += "    CDN[CloudFront CDN] --> S3\n";
    diagram += "    User --> CDN\n";
  } else if (pattern === "event-driven") {
    diagram += "    API --> Producer[Event Producer]\n";
    diagram += "    Producer --> Queue[Message Queue]\n";
    diagram += "    Queue --> Consumer1[Consumer Worker 1]\n";
    diagram += "    Queue --> Consumer2[Consumer Worker 2]\n";
    diagram += "    Consumer1 --> Lake[(Data Lake)]\n";
    diagram += "    Consumer2 --> Lake\n";
  } else {
    diagram += "    API --> App[Application Server]\n";
    diagram += "    App --> DB[(RDBMS)]\n";
  }
  
  return diagram;
}

function generateRationale(
  input: ArchitectureInput,
  topPattern: PatternType,
  score: number
): string {
  const factors: string[] = [];
  
  if (input.expectedDailyUsers > 10000) {
    factors.push(`high user volume (${input.expectedDailyUsers.toLocaleString()} daily users)`);
  } else if (input.expectedDailyUsers > 1000) {
    factors.push(`moderate user volume (${input.expectedDailyUsers.toLocaleString()} daily users)`);
  } else {
    factors.push(`low user volume (${input.expectedDailyUsers.toLocaleString()} daily users)`);
  }
  
  if (input.concurrentUploads > 1000) {
    factors.push("high concurrent upload demand");
  }
  
  if (input.needsAsync) {
    factors.push("asynchronous processing requirements");
  }
  
  factors.push(`${input.constraints.budget} budget constraints`);
  
  if (input.constraints.dataResidency) {
    factors.push("data residency compliance needed");
  }
  
  const factorsList = factors.join(", ");
  
  return `The ${topPattern} pattern scored highest (${score} points) based on your requirements: ${factorsList}. This architecture balances scalability, cost, and operational complexity for your specific use case.`;
}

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
  
  if (topPattern === "microservices" && input.expectedDailyUsers < 1000) {
    risks.push("Microservices may be over-engineering for current scale");
  }
  
  if (topPattern === "serverless" && input.concurrentUploads < 100) {
    risks.push("Serverless cold starts may impact user experience at low volumes");
  }

  return {
    scores,
    topPattern,
    components: COMPONENT_MAP[topPattern],
    risks,
    rationale: generateRationale(input, topPattern, scores[0].score),
    benefits: PATTERN_BENEFITS[topPattern],
    tradeoffs: PATTERN_TRADEOFFS[topPattern],
    mermaidDiagram: generateMermaidDiagram(topPattern, COMPONENT_MAP[topPattern]),
  };
}
