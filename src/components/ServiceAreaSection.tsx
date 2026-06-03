import { FaLocationDot } from "react-icons/fa6";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

export default function ServiceAreaSection() {
  return (
    <section className="section service-area-section">
      <div className="container service-area-grid">
        <FadeIn>
          <SectionHeading
            eyebrow="Service Area"
            title="Based in Searcy, serving nearby Arkansas homes."
            text="Peaches and Clean LLC serves homes within roughly a three-hour radius of Searcy, including the areas shown on their page and surrounding Central Arkansas communities."
          />
        </FadeIn>

        <FadeIn className="area-card" delay={0.1}>
          <div className="area-card-header">
            <FaLocationDot />
            <div>
              <strong>{siteData.location}</strong>
              <span>{siteData.serviceRadius}</span>
            </div>
          </div>

          <div className="area-list">
            {siteData.serviceAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}