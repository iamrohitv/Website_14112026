"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { SpeakerIcon } from "@/components/ui/Icons";
import { faqs } from "@/lib/content";
import styles from "./FAQ.module.css";

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = faqs[activeIndex];
  const pills = faqs
    .map((faq, index) => ({ ...faq, index }))
    .filter((item) => item.index !== activeIndex)
    .slice(0, 4);

  return (
    <section className={styles.section} id="faq" aria-labelledby="faq-title">
      <div className={styles.bg} aria-hidden="true">
        <Image
          src="/images/faqbg.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImage}
          loading="lazy"
        />
        <div className={styles.overlay} />
      </div>

      <div className={`container ${styles.layout}`}>
        <header className={styles.head} data-reveal>
          <Badge>FAQ</Badge>
          <h2 id="faq-title" className={`h2 ${styles.title}`}>
            Frequently Asked
            <br />
            Questions
          </h2>
        </header>

        <div className={styles.chat} data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
          <div className={styles.questionRow}>
            <div className={styles.question} key={`q-${activeIndex}`}>
              {active.question}
            </div>
          </div>

          <div className={styles.answerRow}>
            <div className={styles.answer} aria-live="polite" key={`a-${activeIndex}`}>
              {active.answer}
            </div>
            <button type="button" className={styles.audio} aria-label="Read the answer aloud">
              <SpeakerIcon />
            </button>
          </div>

          <div className={styles.pills} aria-label="More questions">
            {pills.map((pill) => (
              <button
                key={pill.question}
                type="button"
                className={styles.pill}
                onClick={() => setActiveIndex(pill.index)}
              >
                {pill.question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
