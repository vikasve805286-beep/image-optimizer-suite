interface AdPlaceholderProps {
  className?: string;
  size?: "leaderboard" | "banner" | "rectangle" | "large-rectangle";
}

const sizes = {
  leaderboard: "min-h-[90px]",
  banner: "min-h-[60px]",
  rectangle: "min-h-[250px] max-w-[300px]",
  "large-rectangle": "min-h-[280px] max-w-[336px]",
};

export default function AdPlaceholder({ className = "", size = "leaderboard" }: AdPlaceholderProps) {
  return (
    <div
      className={`ad-placeholder ${sizes[size]} ${className}`}
      aria-label="Advertisement placeholder"
      data-testid="ad-placeholder"
    >
      <div className="flex flex-col items-center gap-1 text-muted-foreground/60">
        <span className="text-xs uppercase tracking-wider font-medium">Advertisement</span>
        <span className="text-xs">Google AdSense</span>
      </div>
    </div>
  );
}
