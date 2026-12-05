
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./OurAim.css";

export default function OurAim() {
  useEffect(() => {
    const items = document.querySelectorAll(".aim-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aim-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="our-aim-page">
      <section className="aim-hero">
        <span className="aim-label">THE HEART OF BAMBOO ROOT</span>
        <h1>Small Choices.<br /><em>Greener Tomorrow.</em></h1>
        <p>
          We believe that thoughtful everyday choices can create
          a positive difference for our planet.
        </p>
        <a href="#our-mission" className="aim-button">
          Discover Our Purpose ↓
        </a>
      </section>

      <section className="aim-story aim-reveal">
        <div>
          <span className="aim-label">OUR STORY</span>
          <h2>A little change can make a meaningful difference.</h2>
          <p>
            Bamboo Root was created with a simple thought:
            everyday essentials should be useful, thoughtful
            and more considerate of the environment.
          </p>
          <p>
            We want to encourage people to explore alternatives
            that support a more mindful way of living.
          </p>
        </div>
        <div className="aim-story-art">
          <span>🌿</span>
          <strong>Grow with nature.</strong>
          <small>Live with purpose.</small>
        </div>
      </section>

      <section id="our-mission" className="aim-mission aim-reveal">
        <span className="aim-label">OUR MISSION</span>
        <h2>Make everyday choices more thoughtful.</h2>
        <p>
          Our mission is to offer carefully selected everyday
          products while encouraging responsible consumption,
          environmental awareness and simpler living.
        </p>
      </section>

      <section className="aim-values">
        <div className="aim-reveal">
          <span className="aim-label">WHAT WE BELIEVE IN</span>
          <h2>Our guiding values</h2>
        </div>

        <div className="aim-value-grid">
          <article className="aim-value-card aim-reveal">
            <span>🌱</span>
            <h3>Thoughtful Choices</h3>
            <p>
              Encouraging everyday decisions that consider
              people and the environment.
            </p>
          </article>

          <article className="aim-value-card aim-reveal">
            <span>♻️</span>
            <h3>Less Waste</h3>
            <p>
              Supporting mindful consumption and exploring
              ways to reduce unnecessary waste.
            </p>
          </article>

          <article className="aim-value-card aim-reveal">
            <span>🤎</span>
            <h3>Quality & Care</h3>
            <p>
              Choosing useful products with attention to
              quality, simplicity and everyday needs.
            </p>
          </article>
        </div>
      </section>

      <section className="aim-vision aim-reveal">
        <span className="aim-label">OUR VISION</span>
        <h2>A world where better choices become everyday habits.</h2>
        <p>
          We envision a future where sustainability is not
          complicated, but a natural part of daily life.
        </p>
      </section>

      <section className="aim-closing aim-reveal">
        <h2>Let's grow towards a better tomorrow.</h2>
        <p>Every thoughtful choice is a step in the right direction.</p>
        <Link to="/shop" className="aim-button">
          Explore Our Collection →
        </Link>
      </section>
    </main>
  );
}
