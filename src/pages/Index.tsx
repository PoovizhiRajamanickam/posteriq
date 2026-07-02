import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import ImageUpload from "../components/ImageUpload";
import AnalysisResults, { AnalysisResult } from "../components/AnalysisResults";
import AnalyzingLoader from "../components/AnalyzingLoader";
import { toast } from "sonner";

const Index = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageSelect = useCallback((_f: File, p: string) => {
    setPreview(p);
    setResult(null);
  }, []);

  const analyzeDesign = useCallback(async () => {
    if (!preview) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-poster", {
        body: { imageData: preview },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setResult(data as AnalysisResult);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      toast.error(err?.message || "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  }, [preview]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground">Postr</span>
            <span className="text-2xl font-bold text-gradient-gold">IQ</span>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            AI-Powered Poster Design Critique
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Evaluate your <span className="text-gradient-gold">poster design</span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Upload a poster and get professional-grade critique, scoring, and actionable feedback — all in seconds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <ImageUpload
              onImageSelect={handleImageSelect}
              preview={preview}
              isAnalyzing={isAnalyzing}
            />
            {preview && !isAnalyzing && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={analyzeDesign}
                className="w-full rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
              >
                {result ? "Re-analyze" : "Analyze Design"}
              </motion.button>
            )}
          </div>

          <div>
            {isAnalyzing && <AnalyzingLoader />}
            {result && !isAnalyzing && <AnalysisResults result={result} />}
            {!result && !isAnalyzing && (
              <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-border p-12">
                <p className="text-center text-sm text-muted-foreground">
                  Upload a poster and hit <span className="font-semibold text-primary">"Analyze Design"</span> to get your critique.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
