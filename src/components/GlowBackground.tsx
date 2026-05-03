import { cn } from "../lib/utils";

interface GlowBackgroundProps {
  className?: string;
}

export function GlowBackground({ className }: GlowBackgroundProps) {
  return (
    <div className={cn("fixed inset-0 z-[-1] overflow-hidden pointer-events-none", className)}>
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute top-[40%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[40%] rounded-full bg-primary/10 blur-[150px]" />
    </div>
  );
}
