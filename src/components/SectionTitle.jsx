export default function SectionTitle({
  editionLabel,
  title,
  subtitle,
  align = 'left',
  flanked = false,
  dark = false,
}) {
  const isCentered = align === 'center' || flanked;

  return (
    <div
      style={{
        textAlign: isCentered ? 'center' : 'left',
        marginBottom: '2rem',
        maxWidth: flanked ? '100%' : isCentered ? '760px' : 'none',
        marginLeft: isCentered ? 'auto' : '0',
        marginRight: isCentered ? 'auto' : '0',
      }}
    >
      {editionLabel && !flanked && (
        <span
          className="typewriter-label"
          style={{
            color: dark ? 'var(--color-light-gold)' : 'var(--color-deep-gold)',
            marginBottom: '0.35rem',
          }}
        >
          {editionLabel}
        </span>
      )}

      {flanked ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            marginBottom: subtitle ? '0.65rem' : '0.35rem',
          }}
        >
          <span
            style={{
              flex: 1,
              height: '1px',
              background:
                'linear-gradient(90deg, transparent 0%, rgba(184,134,11,0.55) 100%)',
            }}
          />
          <h2
            className="editorial-heading"
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)',
              color: dark ? 'var(--color-antique-paper)' : 'var(--color-dark-sepia)',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            {title}
          </h2>
          <span
            style={{
              flex: 1,
              height: '1px',
              background:
                'linear-gradient(90deg, rgba(184,134,11,0.55) 0%, transparent 100%)',
            }}
          />
        </div>
      ) : (
        <h2
          className="editorial-heading"
          style={{
            fontSize: 'clamp(1.85rem, 3.4vw, 2.65rem)',
            color: dark ? 'var(--color-antique-paper)' : 'var(--color-dark-sepia)',
            marginBottom: subtitle ? '0.65rem' : '0.85rem',
          }}
        >
          {title}
        </h2>
      )}

      {/* Ornamental Gold Filigree Divider (transparent vector) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: isCentered ? 'center' : 'flex-start',
          gap: '0.65rem',
          marginBottom: subtitle ? '0.85rem' : '0',
        }}
        aria-hidden="true"
      >
        <span
          style={{
            display: 'inline-block',
            width: isCentered ? '64px' : '44px',
            height: '1px',
            backgroundColor: 'var(--color-antique-gold)',
          }}
        />
        <svg
          width="32"
          height="14"
          viewBox="0 0 32 14"
          fill="none"
          style={{ color: 'var(--color-deep-gold)', flexShrink: 0 }}
        >
          <path
            d="M16 1.5C18.2 4.5 22 6 30 7C22 8 18.2 9.5 16 12.5C13.8 9.5 10 8 2 7C10 6 13.8 4.5 16 1.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="rgba(201,162,39,0.28)"
          />
          <circle cx="16" cy="7" r="1.8" fill="currentColor" />
        </svg>
        <span
          style={{
            display: 'inline-block',
            width: isCentered ? '64px' : '110px',
            height: '1px',
            backgroundColor: 'var(--color-antique-gold)',
          }}
        />
      </div>

      {subtitle && (
        <p
          style={{
            fontSize: '1rem',
            color: dark ? 'var(--color-aged-cream)' : 'var(--color-ink-muted)',
            margin: '0 auto',
            maxWidth: '720px',
            lineHeight: 1.68,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
