# 🚀 Quick Start Guide - ArchForgeWise (AFW)

## ⏱️ 5-Minute Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- A web browser

---

## 🎯 Installation

```bash
# 1. Clone the repository
git clone https://github.com/PraneethVithanage/workbench.git
cd workbench

# 2. Install dependencies (takes ~2 minutes)
npm install

# 3. Start development server
npm run dev
```

🎉 **Done!** Open `http://localhost:5000` in your browser.

---

## 🎮 How to Use (30 seconds)

### Step 1: Enter Your Requirements

Fill in the form on the left:

| Field | Example | Description |
|-------|---------|-------------|
| **Daily Active Users** | `10000` | How many users per day? |
| **Peak Concurrent Uploads** | `500` | Max simultaneous operations |
| **Budget Constraint** | `Medium` | Low / Medium / High |
| **Async Processing** | `Toggle ON` | Need background jobs? |
| **Data Residency** | `Toggle OFF` | Compliance requirements? |

### Step 2: Generate Architecture

Click the **"Analyze & Generate Blueprint"** button.

### Step 3: Review Results

You'll see:
- ✅ **Recommended Pattern** (e.g., "Microservices")
- ✅ **Design Rationale** (why this pattern?)
- ✅ **Architecture Diagram** (Mermaid format)
- ✅ **Components List** (what you need)
- ✅ **Benefits & Tradeoffs**
- ✅ **Risk Warnings**

### Step 4: Export

Click **"Export JSON"** to download your architecture blueprint.

---

## 📝 Example Scenarios

### Scenario 1: "I'm building an MVP"

**Input:**
- Users: `500`
- Uploads: `50`
- Budget: `Low`
- Async: `No`
- Residency: `No`

**Result:** **Monolith** ✅
- Simple deployment
- Low cost
- Fast development

---

### Scenario 2: "I'm scaling a startup"

**Input:**
- Users: `25000`
- Uploads: `1200`
- Budget: `Medium`
- Async: `Yes`
- Residency: `No`

**Result:** **Event-Driven** ✅
- High throughput
- Async processing
- Scalable architecture

---

### Scenario 3: "I have spiky traffic"

**Input:**
- Users: `5000`
- Uploads: `2000` (spiky!)
- Budget: `Low`
- Async: `No`
- Residency: `No`

**Result:** **Serverless** ✅
- Pay-per-use
- Auto-scaling
- No servers to manage

---

## 🔧 Troubleshooting

### Port 5000 already in use?

```bash
# Change port in package.json
"dev:client": "vite dev --port 3000"
```

### Dependencies not installing?

```bash
# Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build fails?

```bash
# Check Node.js version
node --version  # Should be 18+

# Update npm
npm install -g npm@latest
```

---

## 🎨 Customization

### Change Scoring Weights

Edit `client/src/lib/engine.ts`:

```typescript
// Line ~195
if (input.expectedDailyUsers > 10000 && p.tags.includes("scale")) 
  s += 3;  // ← Change this weight
```

### Add New Pattern

1. Edit `engine.ts`:
```typescript
const PATTERNS: Pattern[] = [
  // ... existing patterns
  { 
    name: "your-pattern", 
    tags: ["your", "tags"],
    description: "Your description"
  },
];
```

2. Add components:
```typescript
const COMPONENT_MAP = {
  "your-pattern": ["Component 1", "Component 2"],
};
```

3. Restart dev server.

---

## 📊 Understanding the Results

### Score Interpretation

| Score | Meaning |
|-------|---------|
| 0 | Poor fit for requirements |
| 2-3 | Acceptable option |
| 4-6 | Good fit |
| 7+ | Excellent match |

### Pattern Characteristics

**Monolith**
- 👍 Simple, fast development
- 👎 Harder to scale

**Microservices**
- 👍 Highly scalable, flexible
- 👎 Complex operations

**Serverless**
- 👍 Cost-efficient, auto-scale
- 👎 Cold start latency

**Event-Driven**
- 👍 Async, high throughput
- 👎 Complex debugging

---

## 🎓 For Presentations

### Demo Script (2 minutes)

1. **Introduce the tool** (15 sec)
   - "ArchForgeWise automates architecture design decisions"
   - "AFW forges wise decisions through AI-powered analysis"

2. **Show a scenario** (45 sec)
   - Enter requirements live
   - Click generate
   - Walk through results

3. **Highlight key features** (30 sec)
   - Smart scoring algorithm
   - Design rationale
   - Mermaid diagrams
   - Export capability

4. **Show architecture diagram** (30 sec)
   - Copy Mermaid code
   - Paste in Mermaid Live Editor
   - Show visual result

---

## 🔗 Useful Links

- **Mermaid Live Editor**: https://mermaid.live
- **GitHub Repo**: https://github.com/PraneethVithanage/workbench
- **Demo Video**: [Google Drive](https://drive.google.com/file/d/1rDhUvR2UmSdc8_7KaUSP4FAn0Bhv5HRa/view)

---

## 💡 Pro Tips

1. **Try extreme values** to see pattern changes
   - 100 users vs 100,000 users
   - Low budget vs high budget

2. **Export multiple scenarios** to compare architectures

3. **Use the Mermaid diagram** in your documentation

4. **Check "Alternative Patterns"** section for second-best options

5. **Read the risks** - they contain important considerations

---

## 📞 Support

Having issues? Check:
1. Node.js version (18+)
2. Port availability (5000)
3. Browser console for errors

---

## ⚡ Quick Commands

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm start            # Run production build

# Type checking
npm run check        # TypeScript validation
```

---

**Ready to design architectures? Start now!** 🚀

```bash
npm run dev
```

Then open `http://localhost:5000` and start building! 🎉
