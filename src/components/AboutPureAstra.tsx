"use client";

export default function AboutPureAstra() {
  return (
    <section className="about-section">

      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-text">
          <h2>Why Pureastra?</h2>

          <p className="about-desc">
            PureAstra was created with a clear purpose — to develop skincare that is gentle,
            transparent, and thoughtfully formulated.
          </p>

          <p>
            We believe many skincare products today focus only on quick results, sometimes
            overlooking how certain ingredients may irritate the skin or cause breakouts.
            PureAstra takes a different approach. Our formulations are developed with carefully
            selected plant-based ingredients and a mindful philosophy focused on skin comfort,
            hydration, and balance.
          </p>

          <p>
            Our products are cruelty-free and created with a toxin-conscious approach, focusing
            on ingredients that support healthy skin without unnecessary harshness. Each formula
            is designed to be suitable for everyday use and to address common skin concerns,
            especially those experienced by Indian skin types.
          </p>

          <p>
            At PureAstra, every formula has a story — a process of research, testing, and
            continuous improvement to create skincare that people can trust.
          </p>

          {/* Founder Note */}
          <div className="founder-note">
            <h4>Founder’s Note</h4>

            <p>
              Hello, I’m <strong>Gauri Babu</strong>, the founder of PureAstra.
            </p>

            <p>
              PureAstra began as a personal journey of learning about skincare ingredients and
              understanding how formulations interact with the skin. My goal was to create
              skincare that feels gentle, honest, and accessible.
            </p>

            <p>
              As PureAstra grows, I hope to contribute to meaningful causes, including supporting
              cancer patients through charitable initiatives funded by a portion of our profits.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-image">
          <img src="/img/founder.png" alt="Founder" />
        </div>

      </div>

    </section>
  );
}