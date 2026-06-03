import { FaGift, FaHeart, FaShareNodes } from "react-icons/fa6";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";

export default function ReferralSection() {
  return (
    <section className="section referral-section" id="referral">
      <div className="container referral-grid">
        <FadeIn className="referral-copy">
          <span className="eyebrow">Referral Discount</span>
          <h2>{siteData.referral.title}</h2>
          <p>{siteData.referral.description}</p>

          <div className="referral-actions">
            <a className="btn btn-primary" href={siteData.phoneHref}>
              Text / Call {siteData.phone}
            </a>
            <a className="btn btn-secondary" href={siteData.emailHref}>
              Email for an Estimate
            </a>
          </div>
        </FadeIn>

        <FadeIn className="referral-card" delay={0.1}>
          <div className="referral-card-icon">
            <FaGift />
          </div>
          <strong>25% off</strong>
          <span>after a client's 3rd referral</span>

          <div className="referral-mini-grid">
            <div>
              <FaHeart />
              <p>Referral homes</p>
            </div>
            <div>
              <FaShareNodes />
              <p>Facebook, cards, and vehicle magnets</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}