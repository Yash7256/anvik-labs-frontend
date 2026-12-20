const footerLinkClass =
  'text-paragraph-sm text-text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const columnTitleClass = 'text-paragraph-md font-bold text-text-primary'

export default function SiteFooter() {
  return (
    <footer id="footer" className="px-1 pb-0">
      <div className="rounded-[2rem] border border-hairline bg-background p-6 shadow-card sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div>
            <a
              href="#top"
              className="font-heading text-[20px] font-semibold tracking-tight text-text-primary"
            >
              Anvik Labs<span className="text-accent">.</span>
            </a>
            <p className="mt-4 max-w-xl text-paragraph-sm text-text-secondary">
              Anvik Labs is a design and engineering studio. Design, development, SEO, AEO, GEO, and
              aftercare in one package.
            </p>
            <p className="mt-3 text-paragraph-sm font-medium text-text-secondary">
              Remote-first, working with clients worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <nav aria-label="Company links">
              <h2 className={columnTitleClass}>Company</h2>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#how-we-work" className={footerLinkClass}>
                    Work
                  </a>
                </li>
                <li>
                  <a href="#services" className={footerLinkClass}>
                    Services
                  </a>
                </li>
                <li>
                  <a href="#faqs" className={footerLinkClass}>
                    FAQs
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Services links">
              <h2 className={columnTitleClass}>Services</h2>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#services" className={footerLinkClass}>
                    Web design
                  </a>
                </li>
                <li>
                  <a href="#services" className={footerLinkClass}>
                    Web development
                  </a>
                </li>
                <li>
                  <a href="#services" className={footerLinkClass}>
                    SEO, AEO and GEO
                  </a>
                </li>
                <li>
                  <a href="#services" className={footerLinkClass}>
                    Aftercare
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Contact links">
              <h2 className={columnTitleClass}>Contact</h2>
              <ul className="mt-4 space-y-2">
                <li>
                  {/* TODO: Replace with the real contact email before launch. */}
                  <a href="#" className={footerLinkClass}>
                    hello@example.com
                  </a>
                </li>
                <li>
                  {/* TODO: Replace with the real LinkedIn URL before launch. */}
                  <a href="#" className={footerLinkClass}>
                    LinkedIn
                  </a>
                </li>
                <li>
                  {/* TODO: Replace with the real Instagram URL before launch. */}
                  <a href="#" className={footerLinkClass}>
                    Instagram
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-6 text-paragraph-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Anvik Labs. All rights reserved</p>
          <div className="flex flex-wrap gap-5">
            {/* TODO: Replace with the real Terms of Service URL before launch. */}
            <a href="#" className="underline underline-offset-4 transition-colors hover:text-accent">
              Terms of Service
            </a>
            {/* TODO: Replace with the real Privacy Policy URL before launch. */}
            <a href="#" className="underline underline-offset-4 transition-colors hover:text-accent">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>

      <div className="wordmark-fade mt-8 overflow-hidden" aria-hidden="true">
        <div className="translate-y-[12%] whitespace-nowrap text-center font-heading text-[18vw] font-bold leading-[0.75] tracking-tighter text-surface sm:text-[200px]">
          Anvik Labs
        </div>
      </div>
    </footer>
  )
}
