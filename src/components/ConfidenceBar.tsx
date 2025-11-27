interface ConfidenceBarProps {
  supporters: number;
  skeptics: number;
}

export const ConfidenceBar = ({ supporters, skeptics }: ConfidenceBarProps) => {
  const total = supporters + skeptics;
  const supPct = total ? Math.round((supporters / total) * 100) : 50;
  const skePct = 100 - supPct;
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
        <span>Supporters</span>
        <span>Skeptics</span>
      </div>
      <div className="w-full h-2 rounded bg-muted overflow-hidden flex">
        <div style={{ width: `${supPct}%` }} className="bg-teal-500" />
        <div style={{ width: `${skePct}%` }} className="bg-red-500" />
      </div>
      <div className="text-xs mt-1"><span className="text-teal-400 font-medium">{supPct}%</span> confidence</div>
    </div>
  );
};
