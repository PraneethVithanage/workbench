import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { calculateArchitecture, type ArchitectureResult } from "@/lib/engine";
import blueprintBg from "@assets/generated_images/blue_technical_blueprint_grid_background.png";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Download,
  Layers,
  Server,
  Zap
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  expectedDailyUsers: z.coerce.number().min(0, "Must be a positive number"),
  concurrentUploads: z.coerce.number().min(0, "Must be a positive number"),
  needsAsync: z.boolean().default(false),
  budget: z.enum(["low", "medium", "high"]),
  dataResidency: z.boolean().default(false),
});

export default function ArchitecturePage() {
  const [result, setResult] = useState<ArchitectureResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      expectedDailyUsers: 0,
      concurrentUploads: 0,
      needsAsync: false,
      budget: "medium",
      dataResidency: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const res = calculateArchitecture({
      expectedDailyUsers: values.expectedDailyUsers,
      concurrentUploads: values.concurrentUploads,
      needsAsync: values.needsAsync,
      constraints: {
        budget: values.budget,
        dataResidency: values.dataResidency,
      },
    });
    setResult(res);
  }

  const downloadReport = () => {
    if (!result) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "architecture_blueprint.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground relative overflow-hidden">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url(${blueprintBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>

      <div className="relative z-10 p-6 md:p-12">
        <header className="max-w-5xl mx-auto mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <Layers className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Arch Forge Wise</h1>
              <p className="text-sm text-muted-foreground font-medium">Forge Wise Architecture Decisions</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-muted-foreground border px-3 py-1 rounded-full bg-card shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            SYSTEM ONLINE
          </div>
        </header>

        <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="border-none shadow-xl shadow-black/5 overflow-hidden bg-card/80 backdrop-blur-sm">
              <div className="h-1 bg-gradient-to-r from-primary to-blue-400 w-full"></div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-primary" />
                  System Requirements
                </CardTitle>
                <CardDescription>
                  Define your workload parameters to generate an optimal architecture.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="expectedDailyUsers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Daily Active Users</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" placeholder="e.g. 10000" {...field} className="font-mono bg-background/50" />
                          </FormControl>
                          <FormDescription>Expected traffic volume per day.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="concurrentUploads"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Peak Concurrent Uploads</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" placeholder="e.g. 500" {...field} className="font-mono bg-background/50" />
                          </FormControl>
                          <FormDescription>Maximum simultaneous write operations.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Budget Constraint</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-background/50">
                                  <SelectValue placeholder="Select budget" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">Low (Startup)</SelectItem>
                                <SelectItem value="medium">Medium (Growth)</SelectItem>
                                <SelectItem value="high">High (Enterprise)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                      <FormField
                        control={form.control}
                        name="needsAsync"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-muted/30">
                            <div className="space-y-0.5">
                              <FormLabel className="text-base">Async Processing</FormLabel>
                              <FormDescription>
                                Requires background jobs or queues.
                              </FormDescription>
                            </div>
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="dataResidency"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm bg-muted/30">
                            <div className="space-y-0.5">
                              <FormLabel className="text-base">Data Residency</FormLabel>
                              <FormDescription>
                                Strict geographic data storage rules.
                              </FormDescription>
                            </div>
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button type="submit" className="w-full h-12 text-base font-medium shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]">
                      Analyze & Generate Blueprint <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-xl bg-white/50 backdrop-blur-sm text-muted-foreground"
                >
                  <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mb-6">
                    <Server className="w-10 h-10 opacity-50" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Ready to Analyze</h3>
                  <p className="max-w-xs mx-auto">Fill out the requirements form to generate a tailored system architecture recommendation.</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className="space-y-6"
                >
                  <Card className="border-2 border-primary/20 bg-white/80 backdrop-blur-md overflow-hidden relative shadow-xl shadow-primary/5">
                    <div className="absolute top-0 right-0 p-4 opacity-[0.07]">
                      <Server className="w-48 h-48 text-primary" />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between relative z-10">
                        <div>
                          <CardDescription className="uppercase tracking-wider font-mono text-xs font-bold text-primary mb-1 flex items-center gap-2">
                            <CheckCircle2 className="w-3 h-3" />
                            Optimal Architecture
                          </CardDescription>
                          <CardTitle className="text-3xl md:text-4xl uppercase text-primary font-black tracking-tight">
                            {result.topPattern}
                          </CardTitle>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge className="text-lg px-4 py-1 h-auto bg-primary text-primary-foreground border-none shadow-md shadow-primary/20">
                            Score: {result.scores[0].score}
                          </Badge>
                          <Button variant="outline" size="sm" onClick={downloadReport} className="gap-2 h-8 text-xs">
                            <Download className="w-3 h-3" />
                            Export JSON
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                        {result.rationale}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Design Rationale Card */}
                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-blue-600" />
                        Architecture Diagram
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-white p-4 rounded-lg border border-blue-100 font-mono text-xs overflow-x-auto">
                        <pre className="whitespace-pre">{result.mermaidDiagram}</pre>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        💡 Copy this Mermaid diagram to visualize in tools like Mermaid Live Editor
                      </p>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Benefits */}
                    <Card className="bg-white/60 backdrop-blur-sm border-l-4 border-l-green-500">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          Key Benefits
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {result.benefits.map((benefit, i) => (
                            <motion.li 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              key={`benefit-${i}`}
                              className="flex items-start gap-3 text-sm"
                            >
                              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    {/* Tradeoffs */}
                    <Card className="bg-white/60 backdrop-blur-sm border-l-4 border-l-orange-500">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Zap className="w-4 h-4 text-orange-600" />
                          Tradeoffs to Consider
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {result.tradeoffs.map((tradeoff, i) => (
                            <motion.li 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              key={`tradeoff-${i}`}
                              className="flex items-start gap-3 text-sm text-muted-foreground"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-2"></div>
                              <span>{tradeoff}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white/60 backdrop-blur-sm border-l-4 border-l-primary">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Box className="w-4 h-4 text-primary" />
                          Core Components
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {result.components.map((comp, i) => (
                            <motion.li 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              key={comp} 
                              className="flex items-center gap-3 p-2.5 rounded-md bg-white border border-slate-100 shadow-sm"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                              <span className="font-mono text-sm font-medium">{comp}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <div className="space-y-6">
                      <Card className="bg-white/60 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            Risk Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {result.risks.length > 0 ? (
                            <ul className="space-y-3">
                              {result.risks.map((risk, i) => (
                                <li key={i} className="flex gap-3 text-sm text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 p-3 rounded-md border border-amber-100 dark:border-amber-900/50">
                                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                  {risk}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 p-3 rounded-md bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900/50">
                              <CheckCircle2 className="w-5 h-5" />
                              <span className="text-sm font-medium">No critical risks detected.</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Card className="bg-white/60 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <Zap className="w-4 h-4 text-blue-500" />
                            Alternative Patterns
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {result.scores.slice(1).map((s, i) => (
                              <div key={s.name} className="flex items-center justify-between text-sm">
                                <span className="capitalize text-muted-foreground font-medium">{s.name}</span>
                                <div className="flex items-center gap-3">
                                  <div className="h-1.5 w-24 bg-muted rounded-full overflow-hidden">
                                    <div 
                                      className="h-full bg-slate-400" 
                                      style={{ width: `${(s.score / result.scores[0].score) * 100}%` }}
                                    ></div>
                                  </div>
                                  <span className="font-mono text-xs w-4 text-right">{s.score}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
