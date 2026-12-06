import {
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

export function getPath(): string {
  const h = window.location.hash.replace(/^#/, "");
  return h === "" ? "/" : h;
}

export function useHashRoute(): string {
  const [path, setPath] = useState<string>(getPath());

  useEffect(() => {
    const onChange = () => {
      setPath(getPath());
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return path;
}

type LinkProps = {
  to: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "onClick">;

export function Link({ to, children, className, ariaLabel, onClick, ...rest }: LinkProps) {
  return (
    <a href={`#${to}`} className={className} aria-label={ariaLabel} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
