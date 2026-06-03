import { FaEnvelope, FaPhone } from "react-icons/fa6";
import { siteData } from "@/data/site";
import FadeIn from "@/components/FadeIn";

export default function FinalCTA() {
  return (
    <section className="section final-cta-section" id="contact">
      <div className="container final-cta-grid">
        <FadeIn className="final-cta-copy">
          <span className="eyebrow">{siteData.finalCta.eyebrow}</span>
          <h2>{siteData.finalCta.title}</h2>
          <p>{siteData.finalCta.text}</p>

          <div className="contact-links">
            <a href={siteData.phoneHref}>
              <FaPhone />
              {siteData.phone}
            </a>
            <a href={siteData.emailHref}>
              <FaEnvelope />
              {siteData.email}
            </a>
          </div>
        </FadeIn>

        <FadeIn className="quote-form-card" delay={0.1}>
          <h3>Request a Free Estimate</h3>

          <form>
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" />
            </label>

            <label>
              Phone
              <input type="tel" name="phone" placeholder="Your phone number" />
            </label>

            <label>
              Service Needed
              <select name="service">
                <option>Home cleaning</option>
                <option>Organizing</option>
                <option>Decluttering</option>
                <option>Basement cleaning</option>
                <option>General home needs</option>
              </select>
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us what you need help with"
              />
            </label>

            <button className="btn btn-primary" type="submit">
              Send Estimate Request
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}