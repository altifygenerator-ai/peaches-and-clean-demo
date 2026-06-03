import Image from "next/image";
import { siteData } from "@/data/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-shell">
        <a href="#" className="brand" aria-label="Peaches and Clean LLC home">
          <span className="brand-mark">
            <Image
              src="/images/brand/peaches-logo.jpg"
              alt="Peaches and Clean LLC logo"
              width={96}
              height={96}
              priority
            />
          </span>

          <span className="brand-text">
            <strong>{siteData.businessName}</strong>
            <span>{siteData.category}</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Main navigation">
          {siteData.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-secondary" href={siteData.emailHref}>
            Email
          </a>
          <a className="btn btn-primary" href={siteData.phoneHref}>
            Call {siteData.phone}
          </a>
        </div>
      </div>
    </header>
  );
}