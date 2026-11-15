"use client";

import { useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import {
  CheckIcon,
  ClockAlertIcon,
  SpinnerIcon,
  TrendIcon,
} from "@/components/ui/Icons";
import { gettingStartedTabs, simulationRows } from "@/lib/content";
import styles from "./GettingStarted.module.css";

const sourceRows = [
  { name: "Product documentation", meta: "42 pages", color: "blue" },
  { name: "Help center", meta: "118 articles", color: "green" },
  { name: "Demo recordings", meta: "12 videos", color: "violet" },
  { name: "Sales call library", meta: "Processing", color: "amber" },
  { name: "Brand messaging", meta: "Indexed", color: "blue" },
];

const launchRows = [
  { name: "Website", meta: "Embedded demo", state: "Live" },
  { name: "Outbound links", meta: "Personalized links", state: "Live" },
  { name: "In-product", meta: "Customer onboarding", state: "Staged" },
  { name: "HubSpot", meta: "CRM routing", state: "Connected" },
];

const improveRows = [
  { name: "Buyer questions answered", value: "1,284", delta: "+18%" },
  { name: "Objections handled", value: "342", delta: "+12%" },
  { name: "Demo completion", value: "78%", delta: "+6%" },
  { name: "New insights captured", value: "96", delta: "+24%" },
];

function PanelHead({ title, count }: { title: string; count: string }) {
  return (
    <div className={styles.panelHead}>
      <span className={styles.panelTitle}>{title}</span>
      <span className={styles.panelCount}>{count}</span>
    </div>
  );
}

function SimulationPanel() {
  return (
    <>
      <PanelHead title="Simulations" count="Simulating 324/1000 runs" />
      <div className={styles.simList}>
        {simulationRows.map((row) => (
          <div className={styles.simRow} key={row.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={row.avatar}
              alt=""
              width={34}
              height={34}
              className={styles.simAvatar}
              loading="lazy"
            />
            <div className={styles.simPerson}>
              <strong>{row.name}</strong>
              <span>{row.role}</span>
            </div>
            <span className={styles.simStatus}>{row.status}</span>
            <span
              className={`${styles.simState} ${
                row.state === "done"
                  ? styles.stateDone
                  : row.state === "warning"
                    ? styles.stateWarning
                    : styles.stateProgress
              }`}
              aria-label={
                row.state === "done"
                  ? "Complete"
                  : row.state === "warning"
                    ? "Needs review"
                    : "In progress"
              }
            >
              {row.state === "done" ? (
                <CheckIcon />
              ) : row.state === "warning" ? (
                <ClockAlertIcon />
              ) : (
                <SpinnerIcon />
              )}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function TrainPanel() {
  return (
    <>
      <PanelHead title="Knowledge Sources" count="Indexing 18 sources" />
      <div className={styles.sourceList}>
        {sourceRows.map((row) => (
          <div className={styles.sourceRow} key={row.name}>
            <span className={`${styles.sourceIcon} ${styles[`source${row.color}`]}`}>
              {row.name.slice(0, 1)}
            </span>
            <div className={styles.sourceCopy}>
              <strong>{row.name}</strong>
              <span>{row.meta}</span>
            </div>
            <span className={styles.sourceStatus}>
              {row.meta === "Processing" ? <SpinnerIcon /> : <CheckIcon />}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function LaunchPanel() {
  return (
    <>
      <PanelHead title="Deployments" count="Live on 3 surfaces" />
      <div className={styles.launchList}>
        {launchRows.map((row) => (
          <div className={styles.launchRow} key={row.name}>
            <div className={styles.launchCopy}>
              <strong>{row.name}</strong>
              <span>{row.meta}</span>
            </div>
            <span
              className={`${styles.launchState} ${
                row.state === "Staged" ? styles.launchStaged : styles.launchLive
              }`}
            >
              {row.state}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function ImprovePanel() {
  return (
    <>
      <PanelHead title="Performance" count="Last 30 days" />
      <div className={styles.metricsList}>
        {improveRows.map((row) => (
          <div className={styles.metricRow} key={row.name}>
            <div className={styles.metricCopy}>
              <strong>{row.name}</strong>
              <span>{row.value}</span>
            </div>
            <span className={styles.metricDelta}>{row.delta}</span>
            <TrendIcon className={styles.metricSpark} />
          </div>
        ))}
      </div>
    </>
  );
}

const panels = {
  train: TrainPanel,
  simulate: SimulationPanel,
  launch: LaunchPanel,
  improve: ImprovePanel,
};

export function GettingStarted() {
  const [activeIndex, setActiveIndex] = useState(1);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab = gettingStartedTabs[activeIndex];
  const Panel = panels[activeTab.id as keyof typeof panels];

  const selectTab = (index: number) => {
    setActiveIndex(index);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = gettingStartedTabs.length - 1;
    let next = activeIndex;
    if (event.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
    else if (event.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className={styles.section} id="getting-started" aria-labelledby="getting-started-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <Badge tone="light">Getting Started</Badge>
          <h2 id="getting-started-title" className={`h2 ${styles.title}`}>
            Go Live in Weeks, Not Months
          </h2>
        </div>

        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Getting started steps"
          data-reveal
          style={{ ["--reveal-delay" as string]: "60ms" }}
        >
          {gettingStartedTabs.map((tab, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`getting-tab-${tab.id}`}
                aria-selected={active}
                aria-controls="getting-panel"
                tabIndex={active ? 0 : -1}
                className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                onClick={() => selectTab(index)}
                onKeyDown={onKeyDown}
              >
                <span className={styles.tabLabel}>{tab.label}</span>
                <span className={styles.tabDescription}>{tab.description}</span>
                <span className={styles.tabLine}>
                  <span className={styles.tabLineFill} />
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={styles.stage}
          id="getting-panel"
          role="tabpanel"
          aria-labelledby={`getting-tab-${activeTab.id}`}
          data-reveal
          style={{ ["--reveal-delay" as string]: "100ms" }}
        >
          <div className={styles.stageBg} aria-hidden="true" />
          <div className={styles.stageShade} aria-hidden="true" />
          <div className={styles.panel} key={activeTab.id}>
            <Panel />
          </div>
        </div>
      </div>
    </section>
  );
}
