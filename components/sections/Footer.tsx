import { footerColumns } from "@/lib/content";
import { LinkedInIcon, XIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo className={styles.footerLogo} />
            <p className={styles.tagline}>Run conversational product demos, 24/7</p>
            <div className={styles.socials}>
              <a
                href="https://www.linkedin.com"
                className={styles.social}
                aria-label="Hobbes on LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://x.com"
                className={styles.social}
                aria-label="Hobbes on X"
                target="_blank"
                rel="noreferrer"
              >
                <XIcon />
              </a>
            </div>
          </div>

          <div className={styles.columns}>
            {footerColumns.map((column) => (
              <div className={styles.column} key={column.title}>
                <h3 className={styles.columnTitle}>{column.title}</h3>
                <ul className={styles.links}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.link}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.wordmarkWrap} aria-hidden="true">
        <span className={styles.wordmark}>Hobbes</span>
      </div>

      <div className="container">
        <p className={styles.copyright}>
          ©2026 All Rights reserved to Hobbes. Designed by Bricx
        </p>
      </div>
    </footer>
  );
}
