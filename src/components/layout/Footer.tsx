import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { SITE_INFO } from "@/lib/constants";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer} suppressHydrationWarning>
      <div className={`container ${styles.fItems}`}>
        <div className={styles.grid}>
          {/* Column 1: Logo & About (matches KarrasAgro footer-item.about) */}
          <div className={styles.aboutCol}>
            <Link href="/" className={styles.logoWrap}>
              <Image
                src="/logo.jpg"
                alt="Eriezon Crop Science"
                width={150}
                height={46}
                className={styles.logo}
              />
            </Link>
            <p className={styles.aboutText}>
              Eriezon Crop Science India Pvt. Ltd. is an ISO 9001:2015 certified agrochemical company committed to empowering farmers with science-backed crop protection solutions.
            </p>
            <Link href="/distributorship/apply" className={styles.ctaPill}>
              Become a Distributor
            </Link>
          </div>

          {/* Column 2: Explore Links */}
          <div className={styles.linkCol}>
            <h4 className={styles.widgetTitle}>Explore</h4>
            <ul className={styles.linkList}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/crop-solutions">Crop Solutions</Link></li>
              <li><Link href="/distributorship">Distributorship</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Offices */}
          <div className={styles.officesCol}>
            <h4 className={styles.widgetTitle}>Our Offices</h4>
            <div className={styles.officeItem}>
              <span className={styles.officeLabel}>Corporate Office (Marketed by)</span>
              <p>
                {SITE_INFO.corporateAddress}
              </p>
            </div>
            <div className={styles.officeItem}>
              <span className={styles.officeLabel}>Registered Office</span>
              <p>{SITE_INFO.registeredAddress}</p>
            </div>
          </div>

          {/* Column 4: Contact Info with dashed circular icons */}
          <div className={styles.contactCol}>
            <h4 className={styles.widgetTitle}>Contact Info</h4>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.iconCircle}>
                  <Phone size={17} />
                </span>
                <div>
                  <strong>Toll Free</strong>
                  <a href={SITE_INFO.tollFreeHref}>{SITE_INFO.tollFree}</a>
                </div>
              </li>
              <li>
                <span className={styles.iconCircle}>
                  <Mail size={17} />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                </div>
              </li>
              <li>
                <span className={styles.iconCircle}>
                  <Globe size={17} />
                </span>
                <div>
                  <strong>Website</strong>
                  <a href={SITE_INFO.url} target="_blank" rel="noopener noreferrer">
                    {SITE_INFO.displayUrl}
                  </a>
                </div>
              </li>
              <li>
                <span className={styles.iconCircle}>
                  <MapPin size={17} />
                </span>
                <div>
                  <strong>Certification</strong>
                  <span>{SITE_INFO.certification}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Exact KarrasAgro footer-bottom bar with rounded #1a4133 extension */}
      <div className={styles.footerBottomWrap}>
        <div className={`container ${styles.footerBottom}`}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {SITE_INFO.name} All Rights Reserved.
          </p>
          <ul className={styles.bottomLinks}>
            <li><Link href="/contact">Support</Link></li>
            <li><Link href="/distributorship">Distributorship</Link></li>
            <li><Link href="/products">Products</Link></li>
          </ul>
        </div>
      </div>

      {/* KarrasAgro decorative bottom corner foliage shapes */}
      <div className={styles.shapeLeftBottom} aria-hidden="true" />
      <div className={styles.shapeRightBottom} aria-hidden="true" />
    </footer>
  );
}
