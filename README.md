# 🏗️ ArchForgeWise (AFW) - Software Engineering Workbench

> An AI-powered software architecture design automation tool that forges wise architectural decisions based on high-level requirements.

## 📚 Academic Project

**Course:** Software Architecture Concepts - Assignment 2025 S3  
**Team Members:**
- Priyankara H.V.P. (258276L)
- Nisais N (258261L)

## 🎯 Project Goal

Build an intelligent workbench that accepts high-level user requirements (natural language or structured input) and produces:
- ✅ Suggested solution architectures
- ✅ Design rationales with scoring
- ✅ Architecture diagrams (Mermaid format)
- ✅ Component recommendations
- ✅ Risk analysis and tradeoffs
- ✅ Exportable architecture blueprints

---

## 🏛️ System Architecture

```
┌─────────────┐
│   User UI   │
└──────┬──────┘
       │
       ↓
┌─────────────────────────────┐
│  Requirement Intake Layer   │
│  (Forms, JSON input)        │
└──────────┬──────────────────┘
           │
           ↓
┌─────────────────────────────┐
│   Pattern Matching Engine   │
│   • Rule-based scoring      │
│   • Tag-based heuristics    │
│   • Constraint validation   │
└──────────┬──────────────────┘
           │
           ↓
┌─────────────────────────────┐
│    Architecture Generator   │
│   • Component mapping       │
│   • Diagram synthesis       │
│   • Rationale generation    │
└──────────┬──────────────────┘
           │
           ↓
┌─────────────────────────────┐
│    Result Presentation      │
│   • Visual components       │
│   • Benefits/Tradeoffs      │
│   • Export capabilities     │
└─────────────────────────────┘
```

---

## 🚀 Features

### 1. **Intelligent Pattern Matching**
Analyzes requirements and scores 4 architectural patterns:
- **Monolith** - Simple, low-scale applications
- **Microservices** - High-scale, distributed systems
- **Serverless** - Spiky traffic, cost-sensitive workloads
- **Event-Driven** - Asynchronous, high-throughput systems

### 2. **Smart Scoring Algorithm**
```typescript
Scoring Factors:
- User Scale (>10k users) → +3 points for "scale" patterns
- Concurrent Load (>1k uploads) → +3 points for "spiky" patterns
- Budget Constraints (low) → +2 points for "cost-sensitive" patterns
- Async Requirements → +2 points for "async" patterns
```

### 3. **Comprehensive Results**
- **Design Rationale**: Why this pattern was chosen
- **Component Architecture**: Specific services/components needed
- **Benefits**: Key advantages of the chosen pattern
- **Tradeoffs**: Challenges and considerations
- **Risk Analysis**: Potential issues and warnings
- **Mermaid Diagram**: Copy-paste ready architecture visualization

### 4. **Export Capabilities**
- JSON export of complete architecture blueprint
- Shareable architecture decisions

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful component library
- **Framer Motion** - Smooth animations
- **React Hook Form + Zod** - Form validation

### Backend
- **Express.js** - API server (currently minimal, frontend-focused)
- **Vite** - Fast development server

### Architecture Engine
- **Rule-based Pattern Matching** - Custom scoring algorithm
- **Constraint Satisfaction** - Budget, scale, async requirements
- **Component Mapping** - Pattern → Technology stack

---

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/PraneethVithanage/workbench.git
cd workbench

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

The application will be available at `http://localhost:5000`

### Production Build

```bash
# Build for production
npm run build

# Run production server
npm start
```

---

## 🎮 How to Use

### 1. **Enter Requirements**
Fill in the following fields:
- **Daily Active Users**: Expected user volume
- **Peak Concurrent Uploads**: Maximum simultaneous operations
- **Budget Constraint**: Low / Medium / High
- **Async Processing**: Toggle for background jobs
- **Data Residency**: Compliance requirements

### 2. **Generate Architecture**
Click "Analyze & Generate Blueprint" to process requirements

### 3. **Review Results**
Examine:
- Recommended pattern with score
- Design rationale
- Architecture diagram (Mermaid format)
- Component list
- Benefits and tradeoffs
- Risk warnings

### 4. **Export**
Download JSON report for documentation

---

## 🧮 Architecture Decision Algorithm

```
STEP 1: Extract Requirements
├─ Parse user inputs
├─ Normalize constraints
└─ Identify scale factors

STEP 2: Score Patterns
├─ For each pattern in [monolith, microservices, serverless, event-driven]:
│   ├─ Initialize score = 0
│   ├─ Check scale requirements → Add points
│   ├─ Check load patterns → Add points
│   ├─ Check budget constraints → Add points
│   └─ Check async needs → Add points
└─ Sort patterns by score (descending)

STEP 3: Select Top Pattern
└─ Choose highest-scoring pattern

STEP 4: Generate Architecture
├─ Map pattern → components
├─ Create Mermaid diagram
├─ Generate rationale
├─ List benefits
├─ List tradeoffs
└─ Identify risks

STEP 5: Present Results
└─ Display comprehensive architecture blueprint
```

---

## 📊 Example Scenarios

### Scenario 1: Small Startup MVP
**Input:**
- 500 daily users
- 50 concurrent uploads
- Low budget
- No async needed

**Output:** **Monolith Pattern**
- Simple deployment
- Low operational cost
- Fast initial development
- Components: Single Deployable, RDBMS

---

### Scenario 2: High-Scale Social Platform
**Input:**
- 50,000 daily users
- 2,000 concurrent uploads
- Medium budget
- Async processing needed

**Output:** **Event-Driven Pattern**
- High throughput
- Async message processing
- Scalable architecture
- Components: API Gateway, Producer, Message Queue, Consumer Workers, Data Lake

---

### Scenario 3: Startup with Spiky Traffic
**Input:**
- 5,000 daily users
- 1,500 concurrent uploads (spiky)
- Low budget
- No async needed

**Output:** **Serverless Pattern**
- Pay-per-use cost model
- Auto-scaling
- No infrastructure management
- Components: API Gateway, Lambda, S3, DynamoDB, CloudFront

---

## 🔬 Technical Deep Dive

### Pattern Scoring Logic

```typescript
function calculateArchitecture(input: ArchitectureInput): ArchitectureResult {
  const scores = PATTERNS.map((p) => {
    let s = 0;
    if (input.expectedDailyUsers > 10000 && p.tags.includes("scale")) s += 3;
    if (input.concurrentUploads > 1000 && p.tags.includes("spiky")) s += 3;
    if (input.constraints.budget === "low" && p.tags.includes("cost-sensitive")) s += 2;
    if (input.needsAsync && p.tags.includes("async")) s += 2;
    return { name: p.name, score: s };
  });
  
  scores.sort((a, b) => b.score - a.score);
  return generateResult(scores[0]);
}
```

### Mermaid Diagram Generation

The tool generates Mermaid syntax based on the chosen pattern:

```mermaid
graph TD
    User([User/Client]) --> API[API Gateway]
    API --> Auth[Auth Service]
    API --> User[User Service]
    User --> Storage[(Object Storage)]
    User --> Queue[Message Queue]
    Queue --> Workers[Worker Pool]
    Workers --> DB[(RDS)]
    Auth --> Cache[(Redis)]
```

---

## 🎓 Academic Contributions

### Key Concepts Demonstrated

1. **Architectural Pattern Recognition**
   - Understanding of fundamental patterns
   - Pattern selection criteria
   - Trade-off analysis

2. **Requirements Engineering**
   - Functional vs. Non-functional requirements
   - Constraint satisfaction
   - Scale estimation

3. **Design Automation**
   - Rule-based expert systems
   - Heuristic algorithms
   - Decision support systems

4. **Software Architecture Principles**
   - Scalability considerations
   - Cost-performance tradeoffs
   - Technology stack selection

---

## 🔮 Future Enhancements

### Phase 2 (Potential Extensions)
- [ ] **LLM Integration**: Natural language requirement parsing
- [ ] **ML-based Ranking**: Learn from historical architecture decisions
- [ ] **Cost Estimation**: Real cloud provider pricing APIs
- [ ] **Security Analysis**: Compliance and security pattern validation
- [ ] **Code Scaffolding**: Generate starter code for chosen pattern
- [ ] **More Patterns**: Layered, Hexagonal, CQRS, Saga
- [ ] **Interactive Diagrams**: Visual architecture editing
- [ ] **Team Collaboration**: Multi-user architecture reviews

### Phase 3 (Advanced Features)
- [ ] **Performance Modeling**: Latency and throughput predictions
- [ ] **A/B Testing**: Compare multiple architecture options
- [ ] **Migration Paths**: Suggest evolution strategies
- [ ] **Industry Templates**: Domain-specific patterns (Finance, Healthcare, E-commerce)

---

## 📁 Project Structure

```
workbench/
├── client/                 # Frontend application
│   ├── src/
│   │   ├── components/     # UI components (shadcn/ui)
│   │   ├── lib/
│   │   │   └── engine.ts   # Core architecture engine ⭐
│   │   ├── pages/
│   │   │   └── home.tsx    # Main interface
│   │   └── main.tsx
│   └── index.html
├── server/                 # Backend (minimal for this phase)
│   ├── index.ts
│   ├── routes.ts
│   └── storage.ts
├── shared/                 # Shared types/schemas
│   └── schema.ts
├── package.json
└── README.md
```

---

## 🎬 Demo & Links

- **GitHub Repository**: [https://github.com/PraneethVithanage/workbench](https://github.com/PraneethVithanage/workbench)
- **Demo Video**: [Google Drive Link](https://drive.google.com/file/d/1rDhUvR2UmSdc8_7KaUSP4FAn0Bhv5HRa/view?usp=sharing)

---

## 📝 License

MIT License - Academic Project for Software Architecture Concepts Course

---

## 👥 Authors

**Priyankara H.V.P.** (258276L)  
**Nisais N** (258261L)

*University of Moratuwa - MSc in Software Architecture*

---

## 🙏 Acknowledgments

- Course instructors for guidance on architectural patterns
- shadcn/ui for the beautiful component library
- React and TypeScript communities for excellent tooling

---

## 📚 References

1. Martin Fowler - Patterns of Enterprise Application Architecture
2. Sam Newman - Building Microservices
3. Chris Richardson - Microservices Patterns
4. AWS Architecture Center - Best Practices
5. Microsoft Azure Architecture Patterns

---

**Built with ❤️ for Software Architecture Education**

---

## 🎯 Why "ArchForgeWise"?

**Arch** - Architecture  
**Forge** - Crafting and building robust solutions  
**Wise** - Intelligent, informed decisions  

*AFW helps you forge wise architecture decisions through AI-powered analysis.*
