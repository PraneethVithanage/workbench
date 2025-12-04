# 🤝 Contributing to ArchForgeWise (AFW)

Thank you for your interest in improving ArchForgeWise! This guide will help you extend and enhance the workbench.

---

## 🎯 Extension Ideas

### Easy (1-2 hours)
- [ ] Add new architectural patterns (Layered, Hexagonal, CQRS)
- [ ] Enhance scoring weights and rules
- [ ] Add more component mappings
- [ ] Improve risk detection rules
- [ ] Add more example scenarios to docs

### Medium (3-5 hours)
- [ ] Implement cost estimation model
- [ ] Add pattern comparison matrix view
- [ ] Create interactive architecture diagrams
- [ ] Add pattern history/favorites
- [ ] Implement user preferences/presets

### Advanced (5+ hours)
- [ ] LLM integration for natural language parsing
- [ ] ML-based pattern ranking
- [ ] Real-time cloud cost API integration
- [ ] Code scaffolding generation
- [ ] Collaborative architecture reviews

---

## 📁 Code Structure Guide

### Key Files to Modify

```
workbench/
├── client/src/
│   ├── lib/
│   │   └── engine.ts          ⭐ Core algorithm - START HERE
│   ├── pages/
│   │   └── home.tsx            UI and form handling
│   └── components/ui/          shadcn/ui components
├── README.md                   Main documentation
├── ARCHITECTURE.md             Technical deep-dive
└── QUICKSTART.md               User guide
```

---

## 🔧 How to Add a New Pattern

### Step 1: Update Type Definition

**File:** `client/src/lib/engine.ts`

```typescript
// Line 4
export type PatternType = 
  | "monolith" 
  | "microservices" 
  | "serverless" 
  | "event-driven"
  | "your-new-pattern";  // ← Add here
```

### Step 2: Add Pattern Configuration

```typescript
// Line 11
const PATTERNS: Pattern[] = [
  // ... existing patterns
  { 
    name: "your-new-pattern", 
    tags: ["your-tag-1", "your-tag-2"],
    description: "Brief description of when to use this pattern"
  },
];
```

### Step 3: Define Components

```typescript
// Line 40
const COMPONENT_MAP: Record<PatternType, string[]> = {
  // ... existing mappings
  "your-new-pattern": [
    "Component A",
    "Component B",
    "Component C",
  ],
};
```

### Step 4: Add Benefits

```typescript
// Line 55
const PATTERN_BENEFITS: Record<PatternType, string[]> = {
  // ... existing
  "your-new-pattern": [
    "Benefit 1: Clear advantage",
    "Benefit 2: Another strength",
    "Benefit 3: Key feature",
  ],
};
```

### Step 5: Add Tradeoffs

```typescript
// Line 80
const PATTERN_TRADEOFFS: Record<PatternType, string[]> = {
  // ... existing
  "your-new-pattern": [
    "Tradeoff 1: Something to consider",
    "Tradeoff 2: Potential challenge",
    "Tradeoff 3: Limitation",
  ],
};
```

### Step 6: Add Diagram Logic

```typescript
// Inside generateMermaidDiagram() function
// Line 115
function generateMermaidDiagram(pattern: PatternType, components: string[]): string {
  let diagram = "graph TD\n";
  diagram += "    User([User/Client]) --> API[API Gateway]\n";
  
  // ... existing patterns
  
  if (pattern === "your-new-pattern") {
    diagram += "    API --> ComponentA[Component A]\n";
    diagram += "    ComponentA --> ComponentB[Component B]\n";
    diagram += "    ComponentB --> ComponentC[Component C]\n";
  }
  
  return diagram;
}
```

### Step 7: Test Your Pattern

```bash
npm run dev
```

Try inputs that should trigger your pattern:
- Adjust tags to match specific requirements
- Test with different user counts, budgets, etc.

---

## 🎨 Scoring Rule Customization

### Adding a New Scoring Factor

**File:** `client/src/lib/engine.ts`, `calculateArchitecture()` function

```typescript
// Line 192
export function calculateArchitecture(input: ArchitectureInput): ArchitectureResult {
  const scores = PATTERNS.map((p) => {
    let s = 0;
    
    // Existing rules
    if (input.expectedDailyUsers > 10000 && p.tags.includes("scale")) s += 3;
    if (input.concurrentUploads > 1000 && p.tags.includes("spiky")) s += 3;
    if (input.constraints.budget === "low" && p.tags.includes("cost-sensitive")) s += 2;
    if (input.needsAsync && p.tags.includes("async")) s += 2;
    
    // NEW RULE: Add your custom scoring logic
    if (input.yourNewFactor > threshold && p.tags.includes("your-tag")) {
      s += weight;  // Choose appropriate weight (1-5)
    }
    
    return { name: p.name, score: s };
  });
  // ... rest of function
}
```

### Adjusting Weights

Current weights:
- Scale factor: **+3 points** (high impact)
- Spiky traffic: **+3 points** (high impact)
- Low budget: **+2 points** (medium impact)
- Async needs: **+2 points** (medium impact)

**Guidelines:**
- Use **+3 to +5** for critical factors
- Use **+2** for important but not critical
- Use **+1** for minor considerations

---

## 🆕 Adding New Input Fields

### Step 1: Update Schema

**File:** `client/src/pages/home.tsx`

```typescript
// Line 29
const formSchema = z.object({
  // ... existing fields
  yourNewField: z.string().min(1, "Required field"),
});
```

### Step 2: Add Form Field

```typescript
// Around line 160 in home.tsx
<FormField
  control={form.control}
  name="yourNewField"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Your Field Label</FormLabel>
      <FormControl>
        <Input {...field} placeholder="Enter value" />
      </FormControl>
      <FormDescription>Help text here</FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>
```

### Step 3: Update ArchitectureInput Interface

**File:** `client/src/lib/engine.ts`

```typescript
// Line 18
export interface ArchitectureInput {
  // ... existing fields
  yourNewField: string;  // Add your field
}
```

### Step 4: Use in Algorithm

Access via `input.yourNewField` in scoring logic.

---

## 🧪 Testing Checklist

Before submitting changes:

- [ ] Code compiles without TypeScript errors
- [ ] Application runs (`npm run dev`)
- [ ] All existing patterns still work
- [ ] New pattern scores correctly for test cases
- [ ] Diagram generates properly
- [ ] Export JSON includes new fields
- [ ] No console errors in browser
- [ ] UI looks good on desktop and mobile
- [ ] Documentation updated (if needed)

---

## 📝 Code Style Guidelines

### TypeScript
```typescript
// Use explicit types
function myFunction(param: string): number {
  return param.length;
}

// Prefer const over let
const myValue = 42;

// Use descriptive names
const userCount = 100;  // ✅ Good
const x = 100;          // ❌ Avoid
```

### React Components
```tsx
// Functional components with TypeScript
export default function MyComponent({ prop }: { prop: string }) {
  return <div>{prop}</div>;
}

// Use semantic HTML
<section>
  <h2>Title</h2>
  <p>Content</p>
</section>
```

### Comments
```typescript
// Brief explanation for complex logic
if (score > 5 && budget === 'low') {
  // Prioritize cost-effective patterns for high-value, budget-constrained projects
  score += 2;
}
```

---

## 🎓 Best Practices

### 1. Keep Patterns Simple
- Each pattern should have clear tags
- Tags should be intuitive (scale, async, cost-sensitive)
- Avoid overlapping tags

### 2. Balanced Scoring
- Don't make one factor too dominant
- Test with various input combinations
- Ensure multiple patterns can "win"

### 3. Clear Communication
- Benefits should be concrete and specific
- Tradeoffs should be honest
- Risks should be actionable

### 4. Maintainable Code
- Keep functions small and focused
- Extract complex logic into separate functions
- Add comments for non-obvious decisions

---

## 🔮 Advanced Extensions

### ML-Based Ranking

Replace rule-based scoring with ML model:

```typescript
// Pseudocode
async function calculateWithML(input: ArchitectureInput) {
  const features = extractFeatures(input);
  const predictions = await model.predict(features);
  return predictions.sort((a, b) => b.confidence - a.confidence)[0];
}
```

### LLM Integration

Parse natural language requirements:

```typescript
async function parseNaturalLanguage(text: string): Promise<ArchitectureInput> {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{
      role: "system",
      content: "Extract architecture requirements from text"
    }, {
      role: "user",
      content: text
    }]
  });
  return JSON.parse(response.choices[0].message.content);
}
```

### Cost Estimation

Integrate cloud pricing APIs:

```typescript
async function estimateCost(pattern: PatternType, scale: number) {
  const pricing = await fetch(`https://pricing.api.aws.com/${pattern}`);
  return calculateMonthlyCost(pricing.data, scale);
}
```

---

## 📚 Learning Resources

### Architecture Patterns
- **Martin Fowler** - Patterns of Enterprise Application Architecture
- **Sam Newman** - Building Microservices
- **Chris Richardson** - Microservices Patterns
- **microservices.io** - Pattern catalog

### React & TypeScript
- **React Docs** - react.dev
- **TypeScript Handbook** - typescriptlang.org/docs
- **shadcn/ui** - ui.shadcn.com

### Algorithms
- **Introduction to Algorithms** (CLRS)
- **Expert Systems** - Russell & Norvig AI book

---

## 🤝 Contribution Process

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/your-feature`)
3. **Make** your changes
4. **Test** thoroughly
5. **Commit** with clear messages (`git commit -m "Add: new pattern X"`)
6. **Push** to your fork (`git push origin feature/your-feature`)
7. **Create** a Pull Request

---

## 💬 Questions?

For this academic project, contact:
- **Priyankara H.V.P.** (258276L)
- **Nisais N** (258261L)

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

**Happy Contributing! 🚀**

Let's make architecture design accessible to everyone!
