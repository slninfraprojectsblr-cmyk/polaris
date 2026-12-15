import { Link } from "@tanstack/react-router";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isFooter = variant === "light";

  return (
    <Link to="/" className="inline-flex items-center" aria-label="Polaris Global Store Corp. home">
      <img
        src={isFooter ? "/images/polaris-footer-logo.png" : "/images/polaris-header-logo.png"}
        alt="Polaris Global Store Corp. logo"
        width={1487}
        height={1058}
        className={isFooter ? "h-20 w-auto object-contain" : "h-14 w-auto object-contain"}
      />
    </Link>
  );
}
