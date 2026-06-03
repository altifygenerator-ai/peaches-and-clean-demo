import { siteData } from "@/data/site";

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Business highlights">
      <div className="container">
        <div className="trust-shell">
          {siteData.trust.map((item) => (
            <div className="trust-item" key={item}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}