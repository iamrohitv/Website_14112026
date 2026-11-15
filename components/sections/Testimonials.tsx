import { Badge } from "@/components/ui/Badge";
import { testimonials } from "@/lib/content";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <Badge>Testimonials</Badge>
          <h2 id="testimonials-title" className={`h2 ${styles.title}`}>
            What Fast-Growing Teams
            <br />
            Say About Hobbes
          </h2>
        </div>
      </div>

      <div className={styles.railViewport} data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
        <div className={styles.rail} aria-label="Customer testimonials">
          {testimonials.map((testimonial) => (
            <article className={styles.card} key={testimonial.name} tabIndex={0}>
              <span className={styles.quoteGlyph} aria-hidden="true">
                “
              </span>
              <blockquote className={styles.quote}>
                <p>{testimonial.quote}</p>
              </blockquote>
              <div className={styles.author}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.avatar}
                  src={testimonial.avatar}
                  alt=""
                  width={30}
                  height={30}
                  loading="lazy"
                />
                <div className={styles.authorCopy}>
                  <span className={styles.name}>{testimonial.name}</span>
                  <span className={styles.role}>{testimonial.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
