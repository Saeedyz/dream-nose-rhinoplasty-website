import { SOCIALS } from "../data/site";
import { cn } from "../utils/cn";
import { SocialIcon } from "./ui";

type Variant = "dark" | "light" | "menu";

export function EditableSocials({
  variant = "dark",
  className,
  iconClassName,
}: {
  variant?: Variant;
  className?: string;
  iconClassName?: string;
  showHint?: boolean;
}) {
  const styles = {
    dark: "border-ivory/15 text-forest-100/75 hover:border-gold-500/60 hover:text-gold-300",
    light: "border-forest-950/20 text-forest-950/70 hover:border-gold-600 hover:text-gold-700",
    menu: "text-forest-100/65 hover:text-gold-300",
  };

  return (
    <div className={className}>
      <div className={cn("flex flex-wrap gap-3", variant === "menu" && "items-center justify-center gap-5")}>
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${social.label}`}
            title={social.label}
            className={cn(
              "flex items-center justify-center transition-all duration-300",
              variant === "menu" ? "h-auto w-auto p-1" : "h-10 w-10 rounded-full border",
              styles[variant],
            )}
          >
            <SocialIcon label={social.label} className={iconClassName ?? "h-[18px] w-[18px]"} />
          </a>
        ))}
      </div>
    </div>
  );
}
