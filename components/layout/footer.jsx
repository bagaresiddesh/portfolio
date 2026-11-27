import { useEffect, useState } from 'react'
import Container from '../structure/container'
import Icon from '../utils/icon.util'
import css from '../../styles/structure/footer.module.scss'
import content from '../../content/footer.json'
import settings from '../../content/_settings.json'

// Accessible names for the icon-only social links
const socialLabels = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  envelope: 'Email'
}

// Year the site was built (inlined by next.config.js), used for the
// pre-rendered HTML so server and client markup match on hydration
const BUILD_YEAR = Number(process.env.BUILD_YEAR) || new Date().getFullYear()

export default function Footer () {
  const [year, setYear] = useState(BUILD_YEAR)

  // Always show the visitor's current year, even if the static build is older
  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className={css.container}>
      <Container spacing={['verticalXXLrg', 'bottomLrg']}>
        <section className={css.sections}>
          <div className={css.social}>
            <div className={css.socialList}>
              {content.social.map(({ url, icon }, index) => {
                const label = socialLabels[icon] || icon
                return (
                  <a
                    key={index}
                    href={url}
                    rel='noopener noreferrer'
                    target='_blank'
                    aria-label={`${label} (opens in a new tab)`}
                    title={label}
                  >
                    {icon == 'envelope' && <Icon icon={['fas', icon]} />}
                    {icon != 'envelope' && <Icon icon={['fab', icon]} />}
                  </a>
                )
              })}
            </div>
          </div>
          <div>
            &copy; {year} {settings.name}. All rights reserved.
          </div>
        </section>
      </Container>
      <div className={css.radialGradient}></div>
      {/* <canvas id='gradient-canvas' className={''} data-transition-in></canvas> */}
    </footer>
  )
}
