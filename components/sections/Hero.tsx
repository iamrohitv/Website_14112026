import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { BrandMark } from "@/components/ui/Icons";
import { heroLogos } from "@/lib/content";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.background} aria-hidden="true">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.backgroundImage}
        />
        <div className={styles.vignette} />
        <div className={styles.fade} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.badgeWrap}>
            <Badge>Demo agent for GTM teams</Badge>
          </div>

          <h1 id="hero-title" className={styles.title}>
            Run Conversational
            <br />
            Product Demos, 24/7
          </h1>

          <p className={styles.subtitle}>
            Hobbes runs product demos the way your best rep would, without asking for a meeting.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn-primary">
              Start Demo
            </a>
            <a href="#contact" className={`btn btn-ghost ${styles.talk}`}>
              Talk to Sales
            </a>
          </div>
        </div>

        <div className={styles.logoRow} aria-label="Trusted by fast-growing teams">
          {heroLogos.map((logo) => (
            <div
              key={logo.name}
              className={`${styles.logoItem} ${logo.className ? styles[logo.className] : ""}`}
            >
              <BrandMark mark={logo.mark} />
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
