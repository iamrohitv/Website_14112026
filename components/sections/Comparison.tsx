import { Badge } from "@/components/ui/Badge";
import { CheckIcon, DotIcon, WarningIcon } from "@/components/ui/Icons";
import { comparisonRows } from "@/lib/content";
import styles from "./Comparison.module.css";

const cellIcon = {
  check: CheckIcon,
  warning: WarningIcon,
  dot: DotIcon,
};

export function Comparison() {
  return (
    <section className={styles.section} id="comparison" aria-labelledby="comparison-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div className={styles.headLeft}>
            <Badge tone="light">Comparison</Badge>
            <h2 id="comparison-title" className={`h2 ${styles.title}`}>
              Built for How Buyers
              <br />
              Actually Buy
            </h2>
          </div>
          <p className={styles.headCopy}>
            Hobbes isn’t a chatbot, click-through tour or video. It’s a guided learning experience,
            designed for modern buyers.
          </p>
        </div>

        <div className={styles.tableWrap} data-reveal style={{ ["--reveal-delay" as string]: "90ms" }}>
          <table className={styles.table}>
            <colgroup>
              <col className={styles.colFeature} />
              <col className={styles.colHobbes} />
              <col className={styles.colSmall} />
              <col className={styles.colSmall} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className={styles.featureHead}>
                  Key Features
                </th>
                <th scope="col" className={styles.hobbesHead}>
                  <span className={styles.hobbesBanner}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/logo.svg" alt="" width={14} height={14} />
                    <span>Hobbes</span>
                  </span>
                </th>
                <th scope="col" className={styles.colHead}>
                  Chatbot
                </th>
                <th scope="col" className={styles.colHead}>
                  Product Tours
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => {
                const HobbesIcon = cellIcon[row.hobbes];
                const ChatbotIcon = cellIcon[row.chatbot];
                const ToursIcon = cellIcon[row.tours];
                return (
                  <tr key={row.feature}>
                    <th scope="row" className={styles.featureCell}>
                      {row.feature}
                    </th>
                    <td className={`${styles.cell} ${styles.hobbesCell}`}>
                      <HobbesIcon
                        className={`${styles.check} ${row.hobbes === "warning" ? styles.warning : ""}`}
                      />
                    </td>
                    <td className={styles.cell}>
                      <ChatbotIcon
                        className={`${styles.check} ${row.chatbot === "warning" ? styles.warning : styles.checkGreen} ${
                          row.chatbot === "dot" ? styles.dot : ""
                        }`}
                      />
                    </td>
                    <td className={styles.cell}>
                      <ToursIcon className={`${styles.check} ${styles.dot}`} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
