import Image from "next/image";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

export default function BeforeAfterSection() {
  return (
    <section className="section before-after-section">
      <div className="container">
        <SectionHeading
          eyebrow={siteData.beforeAfter.eyebrow}
          title={siteData.beforeAfter.title}
          text={siteData.beforeAfter.text}
          center
        />

        <div className="before-after-list">
          {siteData.beforeAfter.items.map((item, index) => (
            <FadeIn className="before-after-card" key={item.title} delay={index * 0.08}>
              <div className="before-after-images">
                <div className="compare-image">
                  <Image
                    src={item.beforeImage}
                    alt={`${item.title} before`}
                    width={720}
                    height={640}
                  />
                  <span>Before</span>
                </div>

                <div className="compare-image">
                  <Image
                    src={item.afterImage}
                    alt={`${item.title} after`}
                    width={720}
                    height={640}
                  />
                  <span>After</span>
                </div>
              </div>

              <div className="before-after-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}