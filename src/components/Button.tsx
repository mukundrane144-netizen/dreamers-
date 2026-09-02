import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: "primary" | "ghost" | "light";
  className?: string;
};

export function Button({
  href,
  children,
  tone = "primary",
  className = "",
}: Props) {
  const look =
    tone === "primary"
      ? "hover:opacity-90 shadow-lg text-white"
      : tone === "light"
        ? "hover:opacity-90 shadow-lg text-void"
        : "border border-white/20 bg-white/5 text-paper hover:bg-white/10 backdrop-blur-md shadow-lg";

  const primaryBg =
    tone === "primary"
      ? { backgroundColor: "#0D0D11" }
      : tone === "light"
        ? { backgroundColor: "#F7F2E6" }
        : {};

  return (
    <Link
      href={href}
      className={`inline-flex h-12 min-w-[9.5rem] items-center justify-center rounded-[var(--radius-btn)] px-7 text-[13px] font-medium tracking-[0.04em] transition-colors ${look} ${className}`}
      style={primaryBg}
    >
      {children}
    </Link>
  );
}
