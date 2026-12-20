import { useCallback, useEffect, useId, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  HeartHandshake,
  Menu,
  PenTool,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import '@fontsource-variable/unbounded'
import { siteConfig } from '../lib/site'
import SignatureCtaButton from './SignatureCtaButton'
import './Hero.css'

const NAV_SECTIONS = ['how-we-work', 'services', 'faqs']

const SERVICE_ITEMS = [
  {
    id: 'design',
    label: 'Detailed Design',
    description: 'UI and UX made with care',
    href: siteConfig.links.services,
    Icon: PenTool,
  },
  {
    id: 'code',
    label: 'Fast, Scalable Code',
    description: 'Built with the latest tech',
    href: siteConfig.links.services,
    Icon: Code2,
  },
  {
    id: 'seo',
    label: 'SEO, AEO and GEO',
    description: 'Found by Google and AI tools',
    href: siteConfig.links.services,
    Icon: Search,
  },
  {
    id: 'ai',
    label: 'AI for Your Business',
    description: 'Smart features for your services',
    href: siteConfig.links.services,
    Icon: Sparkles,
  },
  {
    id: 'aftercare',
    label: '6 Months Free Aftercare',
    description: 'Fixes, updates, and support',
    href: siteConfig.links.services,
    Icon: HeartHandshake,
  },
]

const PRIMARY_LINKS = [
  { label: 'How we work', href: siteConfig.links.howWeWork, section: 'how-we-work' },
  { label: 'FAQs', href: siteConfig.links.faqs, section: 'faqs' },
]

const PROGRESS_SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'how-we-work', label: 'How we work' },
  { id: 'services', label: 'Services' },
  { id: 'faqs', label: 'FAQs' },
]

const HERO_STATS = [
  { value: 'Web · UI/UX · AI', label: 'What we build' },
  { value: 'Free 30-min call', label: 'Start here' },
  { value: 'Remote-first', label: 'Clients worldwide' },
]

function LinkedInIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  )
}

function GitHubIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function InstagramIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.4 6.6h.01" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { key: 'linkedin', label: 'Anvik Labs on LinkedIn', href: siteConfig.social.linkedin, Icon: LinkedInIcon },
  { key: 'github', label: 'Anvik Labs on GitHub', href: siteConfig.social.github, Icon: GitHubIcon },
  { key: 'instagram', label: 'Anvik Labs on Instagram', href: siteConfig.social.instagram, Icon: InstagramIcon },
].filter((item) => Boolean(item.href))

function scrollToTop() {
  if (typeof window.scrollTo !== 'function') return
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  } catch {
    window.scrollTo(0, 0)
  }
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.4
      let next = ''

      for (const id of NAV_SECTIONS) {
        const element = document.getElementById(id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= marker && rect.bottom > marker) {
          next = id
          break
        }
      }

      setActiveSection((current) => (current === next ? current : next))
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return [activeSection, setActiveSection]
}

function ServiceMenuLink({ item, onSelect, role }) {
  const Icon = item.Icon

  return (
    <a
      href={item.href}
      role={role}
      onClick={onSelect}
      className="hero-menu-item"
    >
      <span className="hero-menu-icon" aria-hidden="true">
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <span className="hero-menu-copy">
        <span className="hero-menu-title">{item.label}</span>
        <span className="hero-menu-desc">{item.description}</span>
      </span>
      <ArrowUpRight className="hero-menu-arrow" size={15} strokeWidth={1.8} aria-hidden="true" />
    </a>
  )
}

function HeroNav() {
  const [activeSection, setActiveSection] = useActiveSection()
  const [openMenu, setOpenMenu] = useState(null)
  const servicesOpen = openMenu === 'services'
  const mobileOpen = openMenu === 'mobile'
  const anyMenuOpen = servicesOpen || mobileOpen

  const navRef = useRef(null)
  const notchTopRef = useRef(null)
  const servicesWrapperRef = useRef(null)
  const servicesTriggerRef = useRef(null)
  const dropdownRef = useRef(null)
  const mobileToggleRef = useRef(null)
  const mobilePanelRef = useRef(null)

  const servicesMenuId = useId()
  const mobileMenuId = useId()

  const closeMenus = useCallback(() => {
    setOpenMenu(null)
  }, [])

  useEffect(() => {
    if (!anyMenuOpen) return
    const handlePointerDown = (event) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (servicesOpen && !servicesWrapperRef.current?.contains(target)) {
        setOpenMenu(null)
      }
      if (
        mobileOpen &&
        !mobilePanelRef.current?.contains(target) &&
        !notchTopRef.current?.contains(target)
      ) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [anyMenuOpen, servicesOpen, mobileOpen])

  useEffect(() => {
    if (!anyMenuOpen) return
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (servicesOpen) {
        setOpenMenu(null)
        servicesTriggerRef.current?.focus()
      } else if (mobileOpen) {
        setOpenMenu(null)
        mobileToggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [anyMenuOpen, servicesOpen, mobileOpen])

  const focusDropdownItem = (index) => {
    const links = dropdownRef.current?.querySelectorAll('a[role="menuitem"]')
    if (!links || links.length === 0) return
    const wrapped = (index + links.length) % links.length
    links[wrapped]?.focus()
  }

  const openServicesMenu = (focusIndex) => {
    setOpenMenu('services')
    window.requestAnimationFrame(() => focusDropdownItem(focusIndex))
  }

  const handleServicesTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      openServicesMenu(0)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      openServicesMenu(SERVICE_ITEMS.length - 1)
    }
  }

  const handleDropdownKeyDown = (event) => {
    const links = Array.from(dropdownRef.current?.querySelectorAll('a[role="menuitem"]') ?? [])
    if (links.length === 0) return
    const currentIndex = links.indexOf(document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusDropdownItem(currentIndex === -1 ? 0 : currentIndex + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusDropdownItem(currentIndex === -1 ? links.length - 1 : currentIndex - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusDropdownItem(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusDropdownItem(links.length - 1)
    }
  }

  const handleLogoClick = (event) => {
    event.preventDefault()
    closeMenus()
    scrollToTop()
  }

  const handleNavClick = (section) => {
    closeMenus()
    if (section) setActiveSection(section)
  }

  return (
    <>
      {anyMenuOpen ? (
        <div className="hero-nav-backdrop" aria-hidden="true" onClick={closeMenus} />
      ) : null}

      <header ref={navRef} className="hero-nav">
        <div className="hero-brand">
          <a
            href={siteConfig.links.home}
            onClick={handleLogoClick}
            className="hero-logo"
            aria-label="Anvik Labs, back to top"
          >
            Anvik Labs<span className="hero-logo-dot">.</span>
          </a>
          <span className="hero-badge">Studio</span>
        </div>

        <nav aria-label="Primary" className="hero-nav-links">
          <div ref={servicesWrapperRef} className="hero-nav-item">
            <button
              ref={servicesTriggerRef}
              type="button"
              className="hero-nav-link"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              aria-controls={servicesMenuId}
              data-active={activeSection === 'services' ? 'true' : undefined}
              onClick={() => setOpenMenu((current) => (current === 'services' ? null : 'services'))}
              onKeyDown={handleServicesTriggerKeyDown}
            >
              <span>Services</span>
              <ChevronDown className="hero-nav-chevron" strokeWidth={1.9} aria-hidden="true" />
            </button>

            {servicesOpen ? (
              <div
                ref={dropdownRef}
                id={servicesMenuId}
                role="menu"
                aria-label="Services"
                className="hero-dropdown"
                onKeyDown={handleDropdownKeyDown}
              >
                <div className="hero-menu-label">What we do</div>
                <div className="hero-dropdown-list">
                  {SERVICE_ITEMS.map((item) => (
                    <ServiceMenuLink
                      key={item.id}
                      item={item}
                      role="menuitem"
                      onSelect={() => handleNavClick('services')}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {PRIMARY_LINKS.map((item) => {
            const isActive = activeSection === item.section
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.section)}
                data-active={isActive ? 'true' : undefined}
                aria-current={isActive ? 'location' : undefined}
                className="hero-nav-link"
              >
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>
      </header>

      <div ref={notchTopRef} className="hero-notch-top">
        {SOCIAL_LINKS.length > 0 ? (
          <div className="hero-socials" role="group" aria-label="Social links">
            {SOCIAL_LINKS.map(({ key, label, href, Icon }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="hero-social-link"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        ) : null}

        <SignatureCtaButton
          label="Book a free call"
          href={siteConfig.links.booking}
          className="hero-cta"
          onClick={closeMenus}
        />

        <button
          ref={mobileToggleRef}
          type="button"
          className="hero-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpenMenu((current) => (current === 'mobile' ? null : 'mobile'))}
        >
          {mobileOpen ? (
            <X size={18} strokeWidth={1.9} aria-hidden="true" />
          ) : (
            <Menu size={18} strokeWidth={1.9} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          ref={mobilePanelRef}
          id={mobileMenuId}
          role="region"
          aria-label="Mobile navigation"
          className="hero-mobile-panel"
        >
          <div className="hero-menu-label">Services</div>
          <div className="hero-mobile-group">
            {SERVICE_ITEMS.map((item) => (
              <ServiceMenuLink
                key={item.id}
                item={item}
                onSelect={() => handleNavClick('services')}
              />
            ))}
          </div>

          <div className="hero-mobile-divider" aria-hidden="true" />

          <div className="hero-mobile-group">
            {PRIMARY_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.section)}
                className="hero-mobile-link"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

function HeroProgress() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const sections = PROGRESS_SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean)
    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const nextIndex = PROGRESS_SECTIONS.findIndex((item) => item.id === entry.target.id)
          if (nextIndex !== -1) setActiveIndex(nextIndex)
        }
      },
      { rootMargin: '-44% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <aside className="hero-progress" aria-label="Page progress">
      <span className="hero-progress-num" data-active={activeIndex === 0 ? 'true' : undefined}>
        01
      </span>
      <span className="hero-progress-track" aria-hidden="true">
        <span
          className="hero-progress-fill"
          style={{ transform: `translateY(${activeIndex * 100}%)` }}
        />
      </span>
      <span
        className="hero-progress-num"
        data-active={activeIndex === PROGRESS_SECTIONS.length - 1 ? 'true' : undefined}
      >
        04
      </span>
    </aside>
  )
}

function useHeroViewportWidth() {
  const shellRef = useRef(null)

  useEffect(() => {
    const shell = shellRef.current
    if (!shell) return undefined

    const update = () => {
      const gutter = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
      shell.style.setProperty('--hero-scrollbar', `${gutter}px`)
    }

    update()
    window.addEventListener('resize', update)

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    observer?.observe(document.documentElement)

    return () => {
      window.removeEventListener('resize', update)
      observer?.disconnect()
    }
  }, [])

  return shellRef
}

export default function Hero() {
  const shellRef = useHeroViewportWidth()

  return (
    <section ref={shellRef} id="hero" aria-labelledby="hero-title" className="hero-shell">
      <div className="hero-panel">
        <div className="hero-spline" aria-hidden="true">
          <iframe
            src="https://my.spline.design/rotatinginteractiveherosection-VnK17JQEJWgXOMsgjtbetnm1/"
            frameBorder="0"
            width="100%"
            height="100%"
            title="Anvik Labs interactive 3D background"
            loading="lazy"
            allow="autoplay; fullscreen"
            tabIndex={-1}
            className="hero-spline-frame"
          />
        </div>

        <div className="hero-scrim hero-scrim--top" aria-hidden="true" />
        <div className="hero-scrim hero-scrim--left" aria-hidden="true" />
        <div className="hero-scrim hero-scrim--bottom" aria-hidden="true" />

        <HeroNav />

        <div className="hero-content">
          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">Software Development</span>{' '}
            <span className="hero-title-line">&amp; IT Services</span>
            <span className="sr-only"> for Startups and Businesses Worldwide</span>
          </h1>
          <p className="hero-subtext">
            For startups and businesses worldwide, Anvik Labs is a software company that designs and
            builds web apps, websites and AI solutions. Design and engineering under one roof, with
            clear communication and delivery that works across time zones.
          </p>

          <div className="hero-actions">
            <a href={siteConfig.links.booking} className="hero-founder-link">
              <span className="hero-founder-photo">
                <img
                  src={siteConfig.founder.photo}
                  alt={`${siteConfig.founder.name}, founder of ${siteConfig.name}`}
                  width="44"
                  height="44"
                  decoding="async"
                />
              </span>
              <span>Talk to {siteConfig.founder.name}</span>
            </a>

            <a href={siteConfig.links.howWeWork} className="hero-secondary">
              <span className="hero-secondary-label">See how we work</span>
              <span className="hero-secondary-arrow" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </span>
            </a>
          </div>
        </div>

        <div className="hero-notch-bottom">
          <div className="hero-stats-pill">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-glass-card" aria-labelledby="designers-room-title">
          <h2 id="designers-room-title" className="hero-card-title">
            Designer&apos;s Room
          </h2>
          <span className="hero-card-tag">Now building</span>
          <p className="hero-card-text">
            A community and learning platform for designers. Learn, practice and grow in one place.
          </p>
          <a href={siteConfig.links.waitlist} className="hero-card-button">
            Join the waitlist
          </a>
        </aside>

        <HeroProgress />
      </div>
    </section>
  )
}
