interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "full" | "icon";
  className?: string;
}

export default function Logo({
  size = "md",
  variant = "full",
  className = "",
}: LogoProps) {
  const sizes = {
    sm: { icon: 28, text: "text-xl" },
    md: { icon: 36, text: "text-2xl" },
    lg: { icon: 56, text: "text-4xl" },
  };

  const current = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Ícono: bracket con punto que sugiere código + dato */}
      <svg
        width={current.icon}
        height={current.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <rect width="40" height="40" rx="10" fill="#f97316" />
        <path
          d="M13 13L9 20L13 27"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 13L31 20L27 27"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="2.5" fill="white" />
      </svg>

      {variant === "full" && (
        <span
          className={`${current.text} font-display font-bold text-white tracking-tight`}
        >
          pachosoft<span className="text-brand">.</span>
        </span>
      )}
    </div>
  );
}
