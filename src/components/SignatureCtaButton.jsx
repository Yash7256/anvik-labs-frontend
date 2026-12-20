import { ArrowUpRight } from 'lucide-react'
import './SignatureCtaButton.css'

export default function SignatureCtaButton({
  label,
  href,
  onClick,
  showArrow = true,
  className = '',
}) {
  const classes = ['signature-cta', !showArrow && 'signature-cta--text-only', className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="signature-cta__label">{label}</span>
      {showArrow ? (
        <span className="signature-cta__disc" aria-hidden="true">
          <ArrowUpRight className="signature-cta__arrow" strokeWidth={2} />
        </span>
      ) : null}
    </>
  )

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  )
}
