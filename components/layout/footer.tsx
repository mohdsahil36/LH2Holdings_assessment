import Link from "next/link";
import { Inter, Source_Serif_4 } from "next/font/google";
import { footerStyles } from "@/components/layout/footer.styles";
import { layoutText } from "@/components/layout/localization-text";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export function Footer() {
  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.inner}>
        <div className={footerStyles.top}>
          <div className={footerStyles.brandSection}>
            <Link
              href="/"
              className={`${sourceSerif.className} ${footerStyles.brandTitle}`}
            >
              {layoutText.brand.footerName}
            </Link>
            <p className={`${inter.className} ${footerStyles.brandCopy}`}>
              {layoutText.brand.description}
            </p>
          </div>

          <FooterColumn
            title={layoutText.footer.sectionTitle}
            links={layoutText.navItems.filter((item) => item.href !== "/")}
          />
          <FooterColumn
            title={layoutText.footer.companyTitle}
            links={layoutText.companyLinks}
          />

          <div className={footerStyles.followColumn}>
            <h2 className={`${inter.className} ${footerStyles.columnTitle}`}>
              {layoutText.footer.followTitle}
            </h2>
            <div
              className={footerStyles.socialList}
              aria-label={layoutText.footer.socialLabel}
            >
              {layoutText.socialLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={footerStyles.socialButton}
                  aria-label={link.ariaLabel}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={footerStyles.bottom}>
          <p className={`${inter.className} ${footerStyles.copyrightText}`}>
            &copy; {layoutText.footer.copyright}
          </p>
          <div className={footerStyles.bottomLinks}>
            {layoutText.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                className={`${inter.className} ${footerStyles.legalLink}`}
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  links: Array<{
    href: string;
    label: string;
  }>;
  title: string;
};

function FooterColumn({ links, title }: FooterColumnProps) {
  return (
    <div className={footerStyles.linkColumn}>
      <h2 className={`${inter.className} ${footerStyles.columnTitle}`}>
        {title}
      </h2>
      <ul className={footerStyles.linkList}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              className={`${inter.className} ${footerStyles.linkItem}`}
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
