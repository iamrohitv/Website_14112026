import { Badge } from "@/components/ui/Badge";
import { MarketingIcon, SalesIcon, SuccessIcon } from "@/components/ui/Icons";
import { useCases } from "@/lib/content";
import styles from "./UseCases.module.css";

const icons = {
  marketing: MarketingIcon,
  sales: SalesIcon,
  success: SuccessIcon,
};

export function UseCases() {
  return (
    <section className={styles.section} id="use-cases" aria-labelledby="use-cases-title">
      <span id="solutions" className={styles.anchor} aria-hidden="true" />
      <div className="container">
        <div className={styles.head} data-reveal>
          <Badge tone="light">Use Cases</Badge>
          <h2 id="use-cases-title" className={`h2 ${styles.title}`}>
            One demo agent. Every customer moment.
          </h2>
        </div>

        <div className={styles.grid}>
          {useCases.map((useCase, index) => {
            const Icon = icons[useCase.icon];
            return (
              <article
                className={styles.card}
                key={useCase.title}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
              >
                <span className={styles.tag}>
                  <Icon />
                  {useCase.title}
                </span>
                <div className={styles.copy}>
                  <h3>{useCase.heading}</h3>
                  <p>{useCase.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
