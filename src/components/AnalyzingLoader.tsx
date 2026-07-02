import { motion } from "framer-motion";

const AnalyzingLoader = () => (
  <div className="flex flex-col items-center justify-center gap-6 py-16">
    <div className="relative">
      <motion.div
        className="h-16 w-16 rounded-full border-4 border-border"
        style={{ borderTopColor: "hsl(38, 90%, 55%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0 h-16 w-16 rounded-full border-4 border-transparent"
        style={{ borderBottomColor: "hsl(38, 90%, 55%, 0.3)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
    </div>
    <div className="text-center">
      <p className="text-lg font-semibold text-foreground">Analyzing your poster…</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Evaluating typography, color, layout, hierarchy & creativity
      </p>
    </div>
  </div>
);

export default AnalyzingLoader;
