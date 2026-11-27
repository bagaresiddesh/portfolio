import Container from '../structure/container'
import Icon from '../utils/icon.util'
import css from '../../styles/structure/footer.module.scss'
import content from '../../content/footer.json'

export default function Footer () {
  return (
    <footer className={css.container}>
      <Container spacing={['verticalXXLrg', 'bottomLrg']}>
        <section className={css.sections}>
          <div className={css.social}>
            <div className={css.socialList}>
              {content.social.map(({ url, icon }, index) => {
                return (
                  <a key={index} href={url} rel='noopener noreferrer' target='_blank'>
                    {icon == 'envelope' && <Icon icon={['fas', icon]} />}
                    {icon != 'envelope' && <Icon icon={['fab', icon]} />}
                  </a>
                )
              })}
            </div>
          </div>
          <div>Copyright © 2025 Siddesh Bagare - All Rights Reserved.</div>
        </section>
      </Container>
      <div className={css.radialGradient}></div>
      {/* <canvas id='gradient-canvas' className={''} data-transition-in></canvas> */}
    </footer>
  )
}
