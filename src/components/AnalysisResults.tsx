import { motion } from "framer-motion";
import ScoreRing from "./ScoreRing";
import { Target, MapPin, Lightbulb } from "lucide-react";

export interface AnalysisResult {
  overallScore: number;
  categories: {
    typography: number;
    color: number;
    layout: number;
    visualHierarchy: number;
    creativity: number;
  };
  improvements: string[];
  targetAudience: string;
  bestUseCase: string;
}

interface AnalysisResultsProps {
  result: AnalysisResult;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const AnalysisResults = ({ result }: AnalysisResultsProps) => {
  const categories = [
    { label: "Typography", score: result.categories.typography },
    { label: "Color", score: result.categories.color },
    { label: "Layout", score: result.categories.layout },
    { label: "Hierarchy", score: result.categories.visualHierarchy },
    { label: "Creativity", score: result.categories.creativity },
  ];

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <motion.div
        custom={0}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center rounded-lg border border-border bg-card p-6 glow-gold"
      >
        <ScoreRing score={result.overallScore} label="Overall Score" size="lg" />
      </motion.div>

      {/* Category Breakdown */}
      <motion.div
        custom={1}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="rounded-lg border border-border bg-card p-6"
      >
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          📈 Category Breakdown
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {categories.map((cat) => (
            <ScoreRing key={cat.label} score={cat.score} label={cat.label} />
          ))}
        </div>
      </motion.div>

      {/* Key Improvements */}
      <motion.div
        custom={2}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="rounded-lg border border-border bg-card p-6"
      >
        <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <Lightbulb size={16} className="text-primary" />
          Key Improvements
        </h3>
        <ul className="space-y-3">
          {result.improvements.map((imp, i) => (
            <li key={i} className="flex gap-3 text-sm text-surface-foreground">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {i + 1}
              </span>
              {imp}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Target & Use Case */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <motion.div
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="rounded-lg border border-border bg-card p-5"
        >
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Target size={16} className="text-primary" />
            Target Audience
          </h3>
          <p className="text-sm text-surface-foreground leading-relaxed">{result.targetAudience}</p>
        </motion.div>

        <motion.div
          custom={4}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="rounded-lg border border-border bg-card p-5"
        >
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <MapPin size={16} className="text-primary" />
            Best Use Case
          </h3>
          <p className="text-sm text-surface-foreground leading-relaxed">{result.bestUseCase}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalysisResults;
