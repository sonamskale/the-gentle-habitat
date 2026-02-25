export default function Mattress() {
  return (
    <section className="homepage">

      {/* ================= HERO ================= */}

      <h2 className="section-heading">
        Mattresses
      </h2>

      <p className="intro-text">
        Sleep Easy.
      </p>

      <p className="intro-text">
        You spend one-third of your life on a mattress.
        It should not be the most synthetic surface in your home.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "60px 0" }} />

      {/* ================= WHAT WE OFFER ================= */}

      <h2 className="section-heading">
        What We Offer
      </h2>

      <p className="intro-text">
        Low-emission mattress systems built with material restraint.
      </p>

      <div className="voc-grid" style={{ marginTop: "40px" }}>
        {[
          "100% cotton outer fabric",
          "Natural latex (not synthetic foam blends)",
          "Spring support core for airflow",
          "Cotton padding layers",
          "Minimal glue usage"
        ].map((item, index) => (
          <div key={index} className="voc-card">
            <p>{item}</p>
          </div>
        ))}
      </div>

      <p className="intro-text" style={{ marginTop: "30px" }}>
        No memory foam stacks. No petroleum-heavy foam cores.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= WHAT MOST MATTRESSES USE ================= */}

      <h2 className="section-heading">
        What Most Mattresses Use
      </h2>

      <div className="voc-grid" style={{ marginTop: "40px" }}>
        {[
          "Outer layer — plastic-blend fabrics and synthetic stretch covers",
          "Internal core — memory foam and petroleum-based foam layers",
          "Layer bonding — multiple glued foam stacks increasing synthetic load"
        ].map((item, index) => (
          <div key={index} className="voc-card">
            <p>{item}</p>
          </div>
        ))}
      </div>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= WHAT THAT CAN FEEL LIKE ================= */}

      <h2 className="section-heading">
        What That Can Feel Like
      </h2>

      <div className="voc-grid" style={{ marginTop: "40px" }}>
        {[
          "Chemical smell in the bedroom",
          "Night-time stuffiness",
          "Heat retention and sweating",
          "Skin irritation",
          "Headaches in enclosed spaces"
        ].map((item, index) => (
          <div key={index} className="voc-card">
            <p>{item}</p>
          </div>
        ))}
      </div>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= WHY WE BUILT OUR OWN ================= */}

      <h2 className="section-heading">
        Why We Built Our Own System
      </h2>

      <p className="intro-text">
        When sourcing mattresses for our projects, we found very few
        options that reduced synthetic load without compromising structure.
      </p>

      <p className="intro-text">
        Most premium mattresses still relied heavily on foam.
        So we worked directly with a factory to develop a system aligned
        with our material philosophy.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= OUR MATERIAL APPROACH ================= */}

      <h2 className="section-heading">
        Our Material Approach
      </h2>

      <div className="voc-grid" style={{ marginTop: "40px" }}>
        {[
          "Cotton instead of synthetic blends",
          "Natural latex instead of memory foam",
          "Spring systems for ventilation",
          "Fewer bonded layers",
          "Lower overall emission potential"
        ].map((item, index) => (
          <div key={index} className="voc-card">
            <p>{item}</p>
          </div>
        ))}
      </div>

      <p className="intro-text" style={{ marginTop: "40px" }}>
        Not zero. Reduced. Designed for cleaner sleep environments
        without sacrificing comfort or structural integrity.
      </p>

    </section>
  );
}