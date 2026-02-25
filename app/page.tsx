export default function Home() {
  return (
    <section className="homepage">

      {/* ================= WHAT ARE VOCs ================= */}

      <h2 className="section-heading">
        What Are Volatile Organic Compounds (VOCs)?
      </h2>

      <p className="intro-text">
        VOCs are airborne chemical compounds released from fuels,
        construction materials, furnishings and household products.
      </p>

      <p className="intro-text">
        In urban Indian homes, they accumulate through outdoor infiltration
        and interior material emissions — creating layered exposure.
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "60px 0" }} />

      {/* ================= WHO IT AFFECTS ================= */}

      <h2 className="section-heading">
        Who Do VOCs Affect The Most?
      </h2>

      <div className="voc-grid" style={{ marginTop: "40px" }}>

        <div className="voc-card">
          <h3>👶 Newborns</h3>
          <p>
            Developing lungs and immune systems are highly sensitive
            to chemical exposure.
          </p>
        </div>

        <div className="voc-card">
          <h3>🤰 Pregnant Women</h3>
          <p>
            Indoor air quality directly influences maternal and fetal health.
          </p>
        </div>

        <div className="voc-card">
          <h3>🧒 Young Children</h3>
          <p>
            Higher breathing rates increase exposure relative to body weight.
          </p>
        </div>

        <div className="voc-card">
          <h3>👵 Elderly</h3>
          <p>
            Reduced detoxification capacity increases long-term vulnerability.
          </p>
        </div>

        <div className="voc-card">
          <h3>🫁 Asthma Patients</h3>
          <p>
            VOCs can trigger airway inflammation and breathing difficulty.
          </p>
        </div>

        <div className="voc-card">
          <h3>🌿 Autoimmune Conditions</h3>
          <p>
            Chronic low-level exposure may exacerbate systemic sensitivities.
          </p>
        </div>

        <div className="voc-card">
          <h3>🌸 Allergy & Sensitivity Groups</h3>
          <p>
            Fragrances and synthetic emissions can intensify reactions.
          </p>
        </div>

        <div className="voc-card">
          <h3>🐾 Pets</h3>
          <p>
            Smaller body mass and proximity to floors increase exposure risk.
          </p>
        </div>

      </div>

      <hr style={{ border: "none", borderTop: "1px solid #d6c6b8", margin: "80px 0" }} />

      {/* ================= TOP 12 SOURCES ================= */}

      <h2 className="section-heading">
        Top 12 Sources of VOCs in Urban India
      </h2>

      <div className="voc-grid" style={{ marginTop: "50px" }}>

        <div className="voc-card">
          <h3>Outdoor Traffic & Construction (35–50%)</h3>
          <p>Diesel exhaust, metro construction and asphalt work infiltrate homes through ventilation.</p>
        </div>

        <div className="voc-card">
          <h3>Engineered Wood (25–30%)</h3>
          <p>Plywood, MDF and particle board release formaldehyde over time.</p>
        </div>

        <div className="voc-card">
          <h3>Piped Gas Cooking (15–20%)</h3>
          <p>Combustion produces formaldehyde and nitrogen-based byproducts.</p>
        </div>

        <div className="voc-card">
          <h3>Synthetic Mattresses (15–25%)</h3>
          <p>Polyurethane and memory foam emit residual manufacturing compounds.</p>
        </div>

        <div className="voc-card">
          <h3>Upholstered Furniture (10–20%)</h3>
          <p>Foam cores and adhesives release emissions during early life-cycle phases.</p>
        </div>

        <div className="voc-card">
          <h3>Mosquito Coils & Incense (Up to 50%)</h3>
          <p>Combustion-based products create short but intense indoor VOC spikes.</p>
        </div>

        <div className="voc-card">
          <h3>Cleaning Products (15–20%)</h3>
          <p>Fragranced cleaners release terpenes that react to form secondary pollutants.</p>
        </div>

        <div className="voc-card">
          <h3>Fresh Paints (30–40% New Homes)</h3>
          <p>Solvent-based coatings elevate emissions during curing periods.</p>
        </div>

        <div className="voc-card">
          <h3>Synthetic Fabrics (&lt;10%)</h3>
          <p>Treated textiles and polyester materials emit low-level formaldehyde.</p>
        </div>

        <div className="voc-card">
          <h3>Personal Care Products (&lt;10%)</h3>
          <p>Perfumes and sprays create localized short-term exposure.</p>
        </div>

        <div className="voc-card">
          <h3>Adhesives & Sealants (10–20%)</h3>
          <p>Installation glues release VOCs during curing and aging.</p>
        </div>

        <div className="voc-card">
          <h3>Interior Polishes & Finishes (10–25%)</h3>
          <p>Wood coatings and varnishes emit solvents during application and drying.</p>
        </div>

      </div>

    </section>
  );
}