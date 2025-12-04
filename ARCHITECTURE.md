# 🏛️ Architecture Documentation - ArchForgeWise (AFW)

## System Overview

ArchForgeWise (AFW) is a **rule-based expert system** for software architecture design automation. It implements a **knowledge-based decision support system** that forges wise architectural decisions by mapping high-level requirements to optimal patterns.

---

## Core Components

### 1. **Architecture Engine** (`client/src/lib/engine.ts`)

The heart of the system - implements the pattern matching and scoring algorithm.

```typescript
┌─────────────────────────────────┐
│   calculateArchitecture()       │
│   ┌─────────────────────────┐   │
│   │ 1. Score all patterns   │   │
│   │ 2. Sort by score desc   │   │
│   │ 3. Select top pattern   │   │
│   │ 4. Map to components    │   │
│   │ 5. Generate rationale   │   │
│   │ 6. Create diagram       │   │
│   └─────────────────────────┘   │
└─────────────────────────────────┘
```

**Key Functions:**
- `calculateArchitecture()` - Main entry point
- `generateRationale()` - Explains the decision
- `generateMermaidDiagram()` - Creates visual representation

---

## Pattern Matching Algorithm

### Scoring Heuristics

Each pattern has associated **tags** that represent its strengths:

| Pattern | Tags | Use Case |
|---------|------|----------|
| Monolith | `small`, `low-scale` | < 10k users, simple domains |
| Microservices | `scale`, `flexibility` | > 10k users, complex domains |
| Serverless | `spiky`, `cost-sensitive` | Variable loads, low budget |
| Event-Driven | `async`, `high-throughput` | Async processing, high volume |

### Scoring Rules

```typescript
Base Score = 0

IF expectedDailyUsers > 10,000 AND pattern.tags includes "scale"
  THEN score += 3

IF concurrentUploads > 1,000 AND pattern.tags includes "spiky"
  THEN score += 3

IF budget == "low" AND pattern.tags includes "cost-sensitive"
  THEN score += 2

IF needsAsync == true AND pattern.tags includes "async"
  THEN score += 2
```

### Decision Process

```
Input Requirements
        ↓
    ┌───────────────────────┐
    │ For Each Pattern:     │
    │   Calculate Score     │
    └───────────────────────┘
        ↓
    ┌───────────────────────┐
    │ Sort by Score (desc)  │
    └───────────────────────┘
        ↓
    ┌───────────────────────┐
    │ Select Highest Score  │
    └───────────────────────┘
        ↓
    Generate Architecture
```

---

## Component Mapping

Each pattern maps to specific technology components:

### Monolith Architecture
```
Components:
├── Single Deployable (App Server)
└── RDBMS (PostgreSQL/MySQL)

Best for:
- MVPs and prototypes
- Small teams (1-5 developers)
- Simple business logic
- Budget < $500/month
```

### Microservices Architecture
```
Components:
├── API Gateway (Kong/AWS API Gateway)
├── Auth Service (OAuth2/JWT)
├── User Service
├── Object Storage (S3)
├── Message Queue (RabbitMQ/SQS)
├── Worker Pool
├── RDS (PostgreSQL)
└── Redis (Cache)

Best for:
- Scale > 10k daily users
- Multiple development teams
- Complex business domains
- Budget > $2k/month
```

### Serverless Architecture
```
Components:
├── API Gateway (AWS/Azure)
├── Auth Lambda
├── S3 Storage
├── Lambda Functions
├── DynamoDB
└── CloudFront CDN

Best for:
- Spiky traffic patterns
- Cost optimization
- Minimal ops overhead
- Budget: Pay-per-use
```

### Event-Driven Architecture
```
Components:
├── API Gateway
├── Event Producer
├── Message Queue (Kafka/EventBridge)
├── Consumer Workers (multiple)
└── Data Lake (S3/Azure Data Lake)

Best for:
- Async processing
- High throughput (1k+ ops/sec)
- Real-time data pipelines
- Decoupled systems
```

---

## Diagram Generation

### Mermaid Syntax

The system generates **Mermaid** diagram syntax for each pattern:

```mermaid
graph TD
    User([User/Client]) --> API[API Gateway]
    API --> Service[Business Logic]
    Service --> DB[(Database)]
```

**Why Mermaid?**
- Text-based, version-controllable
- Wide tool support (GitHub, GitLab, VS Code)
- Easy to modify and extend
- Portable across platforms

---

## Risk Analysis

The system performs basic **constraint validation**:

### Risk Detection Rules

1. **Data Residency Risk**
   ```
   IF constraints.dataResidency == true
     THEN warn: "Ensure cloud region matches requirement"
   ```

2. **Over-engineering Risk**
   ```
   IF topPattern == "microservices" AND users < 1000
     THEN warn: "May be over-engineering for current scale"
   ```

3. **Cold Start Risk**
   ```
   IF topPattern == "serverless" AND uploads < 100
     THEN warn: "Cold starts may impact UX at low volumes"
   ```

---

## Design Rationale Generation

### Rationale Components

1. **Scale Analysis**
   - High (>10k): "high user volume"
   - Medium (1k-10k): "moderate user volume"
   - Low (<1k): "low user volume"

2. **Load Characteristics**
   - High concurrency: "high concurrent upload demand"

3. **Processing Model**
   - Async: "asynchronous processing requirements"

4. **Constraints**
   - Budget: "low/medium/high budget constraints"
   - Residency: "data residency compliance needed"

### Example Output
```
"The microservices pattern scored highest (8 points) based on 
your requirements: high user volume (50,000 daily users), 
high concurrent upload demand, asynchronous processing 
requirements, medium budget constraints. This architecture 
balances scalability, cost, and operational complexity for 
your specific use case."
```

---

## Extension Points

### Adding New Patterns

```typescript
// 1. Add to PatternType
export type PatternType = 
  | "monolith" 
  | "microservices" 
  | "serverless" 
  | "event-driven"
  | "layered"        // ← New pattern
  | "hexagonal";     // ← New pattern

// 2. Add to PATTERNS array
const PATTERNS: Pattern[] = [
  // ... existing patterns
  { 
    name: "layered", 
    tags: ["structured", "maintainable"],
    description: "Layered architecture for traditional apps"
  },
];

// 3. Add components
const COMPONENT_MAP: Record<PatternType, string[]> = {
  // ... existing mappings
  layered: ["Presentation Layer", "Business Layer", "Data Layer"],
};

// 4. Add benefits/tradeoffs
const PATTERN_BENEFITS: Record<PatternType, string[]> = {
  // ... existing
  layered: ["Clear separation of concerns", "Easy to test"],
};
```

### Adding New Scoring Factors

```typescript
// In calculateArchitecture()
if (input.newFactor > threshold && p.tags.includes("new-tag")) {
  s += weight;
}
```

### Custom Risk Rules

```typescript
// Add custom validation
if (customCondition) {
  risks.push("Your custom warning message");
}
```

---

## Performance Characteristics

### Time Complexity
- Pattern scoring: **O(p × r)** where p = patterns, r = rules
- Sorting: **O(p log p)**
- Overall: **O(p × r + p log p)** ≈ **O(n)** for fixed p

### Space Complexity
- **O(p + c)** where c = components per pattern
- Constant for fixed pattern/component set

---

## Design Decisions

### Why Client-Side Engine?

**Pros:**
- ✅ No server latency
- ✅ Works offline
- ✅ Simplified deployment
- ✅ No backend scaling issues

**Cons:**
- ❌ Can't leverage server-side ML models
- ❌ Limited to browser compute
- ❌ No centralized learning

**Decision:** For this academic prototype, client-side is sufficient and demonstrates core concepts without infrastructure complexity.

---

## Future Architecture

### Phase 2: Hybrid Model

```
┌─────────────────┐
│   Frontend      │
│ (Quick Rules)   │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Backend API   │
│ (ML Ranking)    │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Database      │
│ (History/Learn) │
└─────────────────┘
```

### Phase 3: LLM Integration

```
User Input (Natural Language)
        ↓
    ┌───────────┐
    │    LLM    │ Parse to structured
    └─────┬─────┘
          ↓
    Current Engine
          ↓
    ┌───────────┐
    │    LLM    │ Generate detailed
    └─────┬─────┘ rationale & docs
          ↓
    Rich Output
```

---

## Testing Strategy

### Unit Tests (Recommended)

```typescript
describe('Architecture Engine', () => {
  it('should select monolith for small scale', () => {
    const result = calculateArchitecture({
      expectedDailyUsers: 100,
      concurrentUploads: 10,
      needsAsync: false,
      constraints: { budget: 'low', dataResidency: false }
    });
    expect(result.topPattern).toBe('monolith');
  });

  it('should select microservices for high scale', () => {
    const result = calculateArchitecture({
      expectedDailyUsers: 50000,
      concurrentUploads: 500,
      needsAsync: false,
      constraints: { budget: 'high', dataResidency: false }
    });
    expect(result.topPattern).toBe('microservices');
  });
});
```

---

## References

- Martin Fowler's Architecture Patterns
- AWS Well-Architected Framework
- Azure Architecture Center
- Microservices.io Patterns

---

**Last Updated:** December 2025  
**Authors:** Priyankara H.V.P., Nisais N
