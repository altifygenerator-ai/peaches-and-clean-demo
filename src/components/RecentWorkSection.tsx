import Image from "next/image";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

export default function RecentWorkSection() {
  return (
    <section className="section recent-work-section section-soft" id="work">
      <div className="container">
        <div className="recent-work-top">
          <SectionHeading
            eyebrow={siteData.recentWork.eyebrow}
            title={siteData.recentWork.title}
            text={siteData.recentWork.text}
          />

          <FadeIn className="stats-card">
            {siteData.stats.map((stat) => (
              <div className="stat-row" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </FadeIn>
        </div>

        <div className="work-grid">
          {siteData.recentWork.images.map((image, index) => (
            <FadeIn className="work-card" key={image.src} delay={index * 0.08}>
              <div className="work-image">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={760}
                  height={640}
                />
              </div>

              {image.label ? <span>{image.label}</span> : null}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}