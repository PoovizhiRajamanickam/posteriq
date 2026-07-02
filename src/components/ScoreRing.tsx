import { motion } from "framer-motion";

interface ScoreRingProps {
  score: number;
  label: string;
  size?: "sm" | "lg";
}

const ScoreRing = ({ score, label, size = "sm" }: ScoreRingProps) => {
  const percent = score * 10;
  const isLarge = size === "lg";
  const ringSize = isLarge ? 120 : 72;
  const strokeWidth = isLarge ? 6 : 4;
  const radius = (ringSize - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 8) return "hsl(142, 70%, 45%)";
    if (s >= 5) return "hsl(38, 90%, 55%)";
    return "hsl(0, 72%, 51%)";
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: ringSize, height: ringSize }}>
        <svg width={ringSize} height={ringSize} className="-rotate-90">
          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            fill="none"
            stroke="hsl(220, 12%, 20%)"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            fill="none"
            stroke={getColor(score)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`font-bold ${isLarge ? "text-3xl" : "text-lg"}`}
            style={{ color: getColor(score) }}
          >
            {score}
          </span>
        </div>
      </div>
      <span className={`text-center text-muted-foreground ${isLarge ? "text-sm font-medium" : "text-xs"}`}>
        {label}
      </span>
    </div>
  );
};

export default ScoreRing;
