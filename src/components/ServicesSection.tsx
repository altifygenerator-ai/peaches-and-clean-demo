import {
  FaBroom,
  FaHouseChimney,
  FaBoxesStacked,
  FaSprayCanSparkles,
} from "react-icons/fa6";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

const icons = [FaHouseChimney, FaSprayCanSparkles, FaBoxesStacked, FaBroom];

export default function ServicesSection() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="No job too big or too small."
          text="Cleaning, organizing, decluttering, and home cleaning needs handled with a friendly, helpful approach."
        />

        <div className="services-grid">
          {siteData.services.map((service, index) => {
            const Icon = icons[index] ?? FaBroom;

            return (
              <FadeIn className="service-card" key={service.title} delay={index * 0.08}>
                <div className="service-icon">
                  <Icon />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}