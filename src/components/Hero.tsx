import Image from "next/image";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <FadeIn className="hero-copy">
          <span className="eyebrow">{siteData.hero.eyebrow}</span>

          <h1>{siteData.hero.title}</h1>

          <p>{siteData.hero.description}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={siteData.phoneHref}>
              {siteData.hero.primaryCta}
            </a>
            <a className="btn btn-secondary" href="#work">
              {siteData.hero.secondaryCta}
            </a>
          </div>

          <div className="hero-points">
            <span>No job too big or too small</span>
            <span>{siteData.location}</span>
            <span>{siteData.serviceRadius}</span>
          </div>
        </FadeIn>

        <FadeIn className="hero-card" delay={0.12}>
          <div className="hero-card-image">
            <Image
              src="/images/work/room-clean-1.jpg"
              alt="Recent cleaning work by Peaches and Clean LLC"
              width={720}
              height={900}
              priority
            />
          </div>

          <div className="hero-card-badge">
            <strong>42+</strong>
            <span>consistent cleaning jobs</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}