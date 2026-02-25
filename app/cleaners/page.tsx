export default function Cleaners() {
  return (
    <section className="homepage">

      <h2 className="section-heading">
        Clean Without Compromise
      </h2>

      <p className="intro-text">
        Everyday cleaning products should not burden the air you breathe.
        We formulate household essentials designed for reduced indoor
        chemical load — without sacrificing performance.
      </p>

      <p className="intro-text">
        Our range includes floor cleaners, kitchen cleaners,
        dishwashing liquids, detergents and bathing soaps —
        designed for daily use in enclosed urban environments.
      </p>

      {/* ================= WHAT WE OFFER ================= */}

      <div className="voc-grid">

        <div className="voc-card">
          <h3>Floor Cleaners</h3>
          <p>
            Low-residue formulations that reduce lingering vapours
            in enclosed indoor spaces.
          </p>
        </div>

        <div className="voc-card">
          <h3>Kitchen Cleaners</h3>
          <p>
            Degreasing systems designed without aggressive
            synthetic fragrance load.
          </p>
        </div>

        <div className="voc-card">
          <h3>Dishwashing Liquids</h3>
          <p>
            Daily-use cleaning with minimized irritant burden
            for hands and respiratory comfort.
          </p>
        </div>

        <div className="voc-card">
          <h3>Detergents & Soaps</h3>
          <p>
            Balanced formulations intended for repeated exposure
            without unnecessary synthetic complexity.
          </p>
        </div>

      </div>

      <hr style={{ margin: "80px 0" }} />

      {/* ================= NORMAL CLEANERS CAUSE ================= */}

      <h2 className="section-heading">
        What Conventional Cleaners Can Cause
      </h2>

      <p className="intro-text">
        Many widely used cleaners rely heavily on synthetic fragrance,
        petroleum-derived solvents and harsh chemical stabilizers.
        In enclosed homes, repeated exposure may contribute to:
      </p>

      <div className="voc-grid">

        <div className="voc-card">
          <h3>Asthma & Breathing Difficulty</h3>
          <p>
            Strong synthetic fragrances and solvent vapours may
            aggravate airways, especially in enclosed kitchens and bathrooms.
          </p>
        </div>

        <div className="voc-card">
          <h3>Headaches & Dizziness</h3>
          <p>
            High fragrance load and solvent evaporation can trigger
            discomfort in sensitive individuals.
          </p>
        </div>

        <div className="voc-card">
          <h3>Skin Rashes & Dryness</h3>
          <p>
            Repeated contact with harsh surfactants may lead to
            irritation and dermatitis.
          </p>
        </div>

        <div className="voc-card">
          <h3>Hormone Disruption</h3>
          <p>
            Certain fragrance stabilizers and plastic-based additives
            have been associated with endocrine interference.
          </p>
        </div>

      </div>

      <hr style={{ margin: "80px 0" }} />

      {/* ================= OUR APPROACH ================= */}

      <h2 className="section-heading">
        Our Approach
      </h2>

      <p className="intro-text">
        We prioritize reduced-fragrance systems, balanced pH profiles
        closer to water, and controlled ingredient transparency —
        designed for repeated daily exposure.
      </p>

      <p className="intro-text">
        Despite using premium-grade inputs, our objective is to
        maintain mid-range pricing — making safer daily-use cleaners
        accessible, not niche.
      </p>

    </section>
  );
}