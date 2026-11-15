import { Badge } from "@/components/ui/Badge";
import styles from "./ContactCTA.module.css";

export function ContactCTA() {
  return (
    <section className={styles.section} id="contact" aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.grid} data-reveal>
          <div className={styles.left}>
            <Badge>Experience a Demo</Badge>
            <h2 id="cta-title" className={`h2 ${styles.title}`}>
              Ready to see Hobbes In
              <br />
              Action?
            </h2>
          </div>

          <div className={styles.right}>
            <p className={styles.copy}>
              Designed for teams who need control, consistency, and measurable impact across every
              demo touchpoint.
            </p>
            <div className={styles.actions}>
              <a href="https://app.hihobbes.com" className="btn btn-primary" target="_blank" rel="noreferrer">
                Start Demo
              </a>
              <a href="mailto:hello@hihobbes.com" className="btn btn-text">
                Talk to Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
