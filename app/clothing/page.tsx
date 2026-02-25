export default function Clothing() {
  return (
    <section className="homepage">

      {/* ================= HERO ================= */}

      <h2 className="section-heading">
        Clothing
      </h2>

      <p className="intro-text">
        The Closest Layer to Your Body.
      </p>

      <p className="intro-text">
        Innerwear is worn for long hours in areas of higher sensitivity and
        prolonged contact. Material choice matters most at this layer.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "60px 0" }} />

      {/* ================= WHAT WE OFFER ================= */}

      <h2 className="section-heading">
        What We Offer
      </h2>

      <div className="voc-grid" style={{ marginTop: "40px" }}>

        <div className="voc-card">
          <h3>100% Cotton Bras</h3>
          <p>
            Pure cotton body fabric designed for breathability
            and prolonged daily wear.
          </p>
        </div>

        <div className="voc-card">
          <h3>100% Cotton Underwear</h3>
          <p>
            Cotton-based construction focused on reducing
            unnecessary synthetic contact.
          </p>
        </div>

      </div>

      <p className="intro-text" style={{ marginTop: "40px" }}>
        The primary garment fabric is 100% cotton.
      </p>

      <ul className="intro-text" style={{ marginTop: "20px", paddingLeft: "20px" }}>
        <li>No synthetic fabric blends</li>
        <li>No artificial dyes</li>
        <li>No chemical bleaching treatments</li>
        <li>Minimal fabric processing</li>
      </ul>

      <p className="intro-text" style={{ marginTop: "30px" }}>
        Structural elastic is used only where necessary for support —
        such as the underband and waistline — and is fully encased in cotton.
        No skin-touching elastic.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= WHY THIS LAYER MATTERS ================= */}

      <h2 className="section-heading">
        Why This Layer Matters
      </h2>

      <p className="intro-text">
        The areas covered by bras and underwear have thinner,
        more sensitive skin and experience extended daily contact.
      </p>

      <ul className="intro-text" style={{ marginTop: "20px", paddingLeft: "20px" }}>
        <li>Higher heat and moisture retention</li>
        <li>Prolonged friction zones</li>
        <li>Continuous fabric-to-skin exposure</li>
      </ul>

      <p className="intro-text" style={{ marginTop: "30px" }}>
        When synthetic fabrics sit directly against these areas,
        exposure becomes constant.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= WHAT MOST INNERWEAR USES ================= */}

      <h2 className="section-heading">
        What Most Innerwear Uses
      </h2>

      <ul className="intro-text" style={{ marginTop: "30px", paddingLeft: "20px" }}>
        <li>Polyester and nylon blends</li>
        <li>Direct skin-contact elastic</li>
        <li>Artificial color dyes</li>
        <li>Chemical whitening treatments</li>
      </ul>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= WHAT THAT CAN FEEL LIKE ================= */}

      <h2 className="section-heading">
        What That Can Feel Like
      </h2>

      <ul className="intro-text" style={{ marginTop: "30px", paddingLeft: "20px" }}>
        <li>Trapped heat</li>
        <li>Reduced ventilation</li>
        <li>Skin irritation in high-friction areas</li>
        <li>Discomfort during long wear</li>
      </ul>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= OUR APPROACH ================= */}

      <h2 className="section-heading">
        Our Material Approach
      </h2>

      <ul className="intro-text" style={{ marginTop: "30px", paddingLeft: "20px" }}>
        <li>Cotton as the primary skin-facing fabric</li>
        <li>Encased elastic only for structural support</li>
        <li>Breathable construction</li>
        <li>No unnecessary chemical finishing</li>
      </ul>

      <p className="intro-text" style={{ marginTop: "30px" }}>
        Designed to reduce synthetic burden at the most intimate layer —
        while maintaining structure and durability.
      </p>

    </section>
  );
}