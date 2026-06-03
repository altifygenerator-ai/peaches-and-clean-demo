import { siteData } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{siteData.businessName}</strong>
          <p>{siteData.category} based in {siteData.location}.</p>
        </div>

        <div>
          <span>Contact</span>
          <a href={siteData.phoneHref}>{siteData.phone}</a>
          <a href={siteData.emailHref}>{siteData.email}</a>
        </div>

        <div>
          <span>Service Area</span>
          <p>{siteData.serviceRadius}</p>
        </div>
      </div>
    </footer>
  );
}