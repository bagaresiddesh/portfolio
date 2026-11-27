// Core packages
import Image from 'next/image'
import Link from 'next/link'
import { m } from 'framer-motion'

// Section structure
import Section from '../../structure/section'
import Container from '../../structure/container'

// Blocks & utils
import SectionTitle from '../../blocks/section.title.block'
import HeroBg from '../../blocks/hero.bg/bg-color-1'
import Icon from '../../utils/icon.util'

// Styles & content
import css from '../../../styles/sections/bio/bio.module.scss'
import content from '../../../content/bio/bio.json'

/**
 * Section: Bio
 * Indian-style bio data: photographs and details grouped by topic.
 * All copy lives in /content/bio/bio.json
 *
 * @returns {jsx} <Bio />
 */
export default function Bio () {
  const { header, groups, photos, photosTitle, backLink } = content

  return (
    <Section classProp={`${css.section} borderBottom`}>
      <Container spacing={['verticalXXXLrg']}>
        <SectionTitle
          preTitle={header.preTitle}
          title={header.title}
          subTitle={header.subTitle}
        />

        <div className={css.body}>
          <section className={css.layout}>
            <m.div
              className={css.photos}
              aria-label={photosTitle}
              role='group'
              {...reveal}
            >
              {photos.map(({ url, alt }, index) => (
                <figure key={url} className={css.photo}>
                  <Image
                    src={url}
                    alt={alt}
                    width={600}
                    height={800}
                    sizes='(max-width: 768px) 100vw, 400px'
                    priority={index === 0}
                  />
                </figure>
              ))}
            </m.div>

            <div className={css.groups}>
              {groups.map(({ title, icon, fields }) => (
                <m.article key={title} className={css.card} {...reveal}>
                  <header className={css.cardHeader}>
                    <span className={css.icon}>
                      <Icon icon={['fas', icon]} />
                    </span>
                    <h3>{title}</h3>
                  </header>

                  <dl className={css.details}>
                    {fields.map(({ label, value }) => (
                      <div key={label} className={css.field}>
                        <dt>{label}</dt>
                        <dd>
                          <Value value={value} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </m.article>
              ))}
            </div>
          </section>

          <div className={css.actions}>
            <Link href={backLink.url} className={css.backLink}>
              <Icon icon={['fas', 'arrow-left']} />
              <span>{backLink.title}</span>
            </Link>
          </div>
        </div>
      </Container>
      <HeroBg theme='bg-color-1' />
    </Section>
  )
}

/**
 * Renders a field value. Parts written in [square brackets] are
 * placeholders still to be filled in, and are shown dimmed.
 */
function Value ({ value }) {
  return String(value)
    .split(/(\[[^\]]*\])/)
    .filter(Boolean)
    .map((part, index) =>
      /^\[.*\]$/.test(part) ? (
        <span key={index} className={css.placeholder}>
          {part.slice(1, -1)}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    )
}

// Gentle fade-up when the block scrolls into view (once)
const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: 'tween', ease: 'easeOut', duration: 0.5 }
}
