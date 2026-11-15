"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ChevronDownIcon, SparkleIcon } from "@/components/ui/Icons";
import { howItWorksSteps } from "@/lib/content";
import styles from "./HowItWorks.module.css";

function SummaryCard({ stepIndex }: { stepIndex: number }) {
  const step = howItWorksSteps[stepIndex];

  return (
    <div className={styles.card}>
      <div className={styles.cardMountain} aria-hidden="true" />
      <div className={styles.cardShade} aria-hidden="true" />

      <div className={styles.app}>
        <div className={styles.summaryPane}>
          <div className={styles.paneHeader}>
            <span className={styles.paneTitle}>
              <SparkleIcon />
              Summary
            </span>
            <span className={styles.paneDots}>•••</span>
          </div>

          <div className={styles.summaryBody} key={step.id}>
            <p>{step.summary}</p>
            <p>
              Hobbes turns the conversation into a shared record, so the buyer and the sales team
              stay aligned on what matters, what was covered, and what comes next.
            </p>
          </div>

          <div className={styles.appRows}>
            {step.rows.map((row) => (
              <div className={styles.appRow} key={row}>
                <span className={styles.rowIcon}>
                  <SparkleIcon />
                </span>
                <span>{row}</span>
                <ChevronDownIcon className={styles.rowChevron} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidePane}>
          <div className={styles.tabs} role="presentation">
            <span className={`${styles.tab} ${styles.tabActive}`}>Qualification</span>
            <span className={styles.tab}>Key Accounts</span>
          </div>

          <div className={styles.people}>
            <div className={styles.person}>
              <span className={`${styles.avatar} ${styles.avatarGreen}`}>SM</span>
              <span className={styles.personCopy}>
                <strong>Sarah Malik</strong>
                <small>Champion</small>
              </span>
            </div>
            <div className={styles.person}>
              <span className={`${styles.avatar} ${styles.avatarAmber}`}>DC</span>
              <span className={styles.personCopy}>
                <strong>David Chen</strong>
                <small>VP, Operations</small>
              </span>
            </div>
            <div className={styles.person}>
              <span className={`${styles.avatar} ${styles.avatarViolet}`}>JR</span>
              <span className={styles.personCopy}>
                <strong>John Rivera</strong>
                <small>Decision Maker</small>
              </span>
            </div>
          </div>

          <div className={styles.nextSteps}>
            <div className={styles.nextRow}>
              <span>Follow-up</span>
              <span className={`${styles.pill} ${styles.pillAmber}`}>Booked</span>
            </div>
            <div className={styles.nextRow}>
              <span>Expansion</span>
              <span className={`${styles.pill} ${styles.pillGreen}`}>Likely</span>
            </div>
            <div className={styles.nextRow}>
              <span>Sentiment</span>
              <span className={`${styles.pill} ${styles.pillMuted}`}>Positive</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(3);
  const activeStep = howItWorksSteps[activeIndex];

  return (
    <section className={styles.section} id="how-it-works" aria-labelledby="how-title">
      <span id="platform" className={styles.anchor} aria-hidden="true" />
      <div className="container">
        <div className={styles.head} data-reveal>
          <div className={styles.headLeft}>
            <Badge>How it works</Badge>
            <h2 id="how-title" className={`h2 ${styles.title}`}>
              How Hobbes runs
              <br />
              Product Demos, 24/7
            </h2>
          </div>
          <p className={styles.headCopy}>
            Hobbes runs product demos the way your best rep would, without asking for a meeting.
          </p>
        </div>

        <div className={styles.body}>
          <div className={styles.stepsColumn} data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
            <div className={styles.stepList} role="tablist" aria-label="How Hobbes runs demos">
              {howItWorksSteps.map((step, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`step-tab-${step.id}`}
                    aria-selected={active}
                    aria-controls="step-detail"
                    tabIndex={active ? 0 : -1}
                    className={`${styles.step} ${active ? styles.stepActive : ""}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className={styles.stepIndex}>0{index + 1}</span>
                    <span>{step.title}</span>
                    <span className={styles.stepDot} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div
              className={styles.stepDetail}
              id="step-detail"
              role="tabpanel"
              aria-labelledby={`step-tab-${activeStep.id}`}
            >
              <div className={styles.detailCopy} key={activeStep.id}>
                <p>{activeStep.description}</p>
              </div>
              <div className={styles.progress} aria-hidden="true">
                <span className={`${styles.progressSegment} ${styles.progressOn}`} />
                <span className={styles.progressSegment} />
              </div>
            </div>
          </div>

          <div className={styles.preview} data-reveal style={{ ["--reveal-delay" as string]: "150ms" }}>
            <SummaryCard stepIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}
