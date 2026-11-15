import { Badge } from "@/components/ui/Badge";
import {
  PlayIcon,
  SparkBarsIcon,
  SparkleIcon,
  TrendIcon,
} from "@/components/ui/Icons";
import { outcomes } from "@/lib/content";
import styles from "./Outcomes.module.css";

function DemoVisual() {
  return (
    <div className={`${styles.visual} ${styles.visualDemo}`} aria-hidden="true">
      <div className={styles.mountain} />
      <div className={styles.visualShade} />
      <div className={styles.demoWindow}>
        <div className={styles.windowTop}>
          <span className={styles.windowDot} />
          <span className={styles.windowTitle}>Hobbes</span>
          <span className={styles.windowMenu}>•••</span>
        </div>
        <div className={styles.windowBody}>
          <span className={`${styles.skeleton} ${styles.skeletonWide}`} />
          <span className={`${styles.skeleton} ${styles.skeletonMid}`} />
          <span className={`${styles.skeleton} ${styles.skeletonWide}`} />
          <div className={styles.windowChips}>
            <span className={styles.chipLive}>Live demo</span>
            <span className={styles.chip}>Book a call</span>
          </div>
        </div>
      </div>
      <div className={styles.floatingPill}>
        <SparkleIcon />
        Ask anything
      </div>
    </div>
  );
}

function ConversationVisual() {
  return (
    <div className={`${styles.visual} ${styles.visualConversation}`} aria-hidden="true">
      <div className={styles.mountain} />
      <div className={styles.visualShade} />
      <div className={styles.chatTop}>
        <div className={styles.bubbleUser}>How does this work for a team of 40?</div>
        <div className={styles.bubbleHobbes}>
          <span>Let me show you the exact workflow.</span>
          <span className={styles.playDot}>
            <PlayIcon />
          </span>
        </div>
      </div>
      <div className={styles.chatPanel}>
        <div className={styles.chatPanelHead}>
          <span className={styles.miniLogo}>
            <SparkleIcon />
          </span>
          <span>Hobbes</span>
          <span className={styles.chatTimer}>04:32</span>
        </div>
        <div className={styles.chatControls}>
          <span className={styles.control}>Mic</span>
          <span className={styles.control}>Share</span>
          <span className={styles.controlRed} />
        </div>
      </div>
    </div>
  );
}

function MetricsVisual() {
  return (
    <div className={`${styles.visual} ${styles.visualMetrics}`} aria-hidden="true">
      <div className={styles.mountain} />
      <div className={styles.visualShade} />
      <div className={`${styles.metricCard} ${styles.metricTop}`}>
        <div className={styles.metricLabel}>Time Saved</div>
        <div className={styles.metricValueRow}>
          <span className={styles.metricValue}>1,663</span>
          <span className={styles.metricUnit}>hrs</span>
          <span className={styles.metricDelta}>+32%</span>
        </div>
        <span className={styles.metricTrend}>
          <TrendIcon />
        </span>
      </div>
      <div className={`${styles.metricCard} ${styles.metricBottom}`}>
        <div className={styles.metricLabel}>Qualified Leads</div>
        <div className={styles.metricValueRow}>
          <span className={styles.metricValue}>1,196</span>
          <span className={styles.metricDelta}>+18%</span>
        </div>
        <span className={styles.metricTrend}>
          <TrendIcon />
        </span>
      </div>
      <div className={styles.metricBadge}>
        <SparkBarsIcon />
      </div>
    </div>
  );
}

const visuals = {
  demo: DemoVisual,
  conversation: ConversationVisual,
  metrics: MetricsVisual,
};

export function Outcomes() {
  return (
    <section className={`section ${styles.section}`} id="outcomes" aria-labelledby="outcomes-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div className={styles.headLeft}>
            <Badge>Outcomes</Badge>
            <h2 id="outcomes-title" className={`h2 ${styles.title}`}>
              Better pipeline. Higher
              <br />
              Conversions. Faster Deals.
            </h2>
          </div>
          <p className={styles.headCopy}>
            What changes when every buyer gets a complete demo experience
          </p>
        </div>

        <div className={styles.grid}>
          {outcomes.map((outcome, index) => {
            const Visual = visuals[outcome.visual];
            return (
              <article
                className={styles.card}
                key={outcome.title}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
              >
                <Visual />
                <div className={styles.copy}>
                  <h3>{outcome.title}</h3>
                  <p>{outcome.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
