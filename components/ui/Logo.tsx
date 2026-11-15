import Link from "next/link";

type LogoProps = {
  className?: string;
  href?: string;
  showWordmark?: boolean;
};

export function Logo({ className = "", href = "/", showWordmark = true }: LogoProps) {
  return (
    <Link href={href} className={`logo ${className}`} aria-label="Hobbes home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logoMark" src="/images/logo.svg" alt="" width={24} height={24} />
      {showWordmark ? <span className="logoWord">Hobbes</span> : null}
    </Link>
  );
}
