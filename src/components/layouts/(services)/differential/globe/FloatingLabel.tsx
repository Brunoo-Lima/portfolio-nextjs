interface IFloatingLabelProps {
  label: string;
  className?: string;
  delay?: number;
}

export const FloatingLabel = ({
  label,
  className,
  delay = 0,
}: IFloatingLabelProps) => {
  return (
    <div
      className={`absolute z-20 animate-float motion-reduce:animate-none ${className ?? ""}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex min-w-28 items-center justify-center gap-2 rounded-lg border border-indigo-400/25 bg-[#111118] px-3 py-2.5 shadow-lg shadow-indigo-500/5">
        <span className="relative flex size-1.5 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-indigo-400 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-1.5 rounded-full bg-indigo-400" />
        </span>

        <span className="text-xs font-medium text-indigo-200">{label}</span>
      </div>
    </div>
  );
};
