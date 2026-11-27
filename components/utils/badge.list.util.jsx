import { useEffect } from 'react'
import { m, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Utility components
import Icon from '../utils/icon.util.jsx'

/**
 * scss reference for utils should probably be pulled in from the first component under the section
 */
import badges from '../../styles/blocks/badges.module.scss'

// Brand icons are self-hosted (copied from Iconify's `logos` and `simple-icons`
// sets) so they never depend on a third-party server at runtime.
// Add a new one with: npm run icon -- <logos|simple-icons> <name>
const ICONS_PATH = '/img/icons'

export default function Badges ({ list, block, color, fullContainer }) {
  const controls = useAnimation()
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: false
  })

  useEffect(() => {
    if (inView) {
      controls.start('visible')
    }
    if (!inView) {
      controls.start('hidden')
    }
  }, [controls, inView])

  const container = {
    hidden: {
      opacity: 1,
      transition: {
        delayChildren: 0.25,
        staggerChildren: 0.025
      }
    },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.025,
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: {
      y: 20,
      opacity: -0.5
    },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  return (
    <m.ul
      className={`${badges.list} ${badges[block]} ${badges[fullContainer]}`}
      //Animations
      ref={ref}
      variants={container}
      initial='hidden'
      animate={controls}
      whileHover='hover'
    >
      {list?.map(({ key, name, type, mono, src, size }) => {
        return (
          <m.li
            key={name}
            className={`${badges.item} ${key}`}
            //Animations
            variants={item}
          >
            <IconModule
              iconKey={key}
              iconType={type}
              color={color}
              mono={mono}
              src={src}
              size={size}
            />
            <span className={badges.title}>{name}</span>
          </m.li>
        )
      })}
    </m.ul>
  )
}

/**
 * Single-color icon: the SVG is used as a mask and filled with the same
 * theme color as the devicon / Font Awesome badges (--icon-bright),
 * so mono icons match across every badge group and theme.
 */
function MonoIcon ({ src, size }) {
  return (
    <span
      className='mono'
      aria-hidden='true'
      style={{
        '--mono-icon-url': `url("${src}")`,
        ...(size && { width: size, height: size })
      }}
    />
  )
}

function IconModule ({ iconKey, iconType, color, mono, src, size }) {
  let colored = 'colored'
  if (color === false) {
    colored = ''
  }

  switch (iconType) {
    case 'far':
    case 'fad':
    case 'fat':
    case 'fas':
      return <Icon icon={[iconType, iconKey]} />
    case 'devicon':
      return <i className={`devicon-${iconKey}-plain ${colored}`} />
    case 'si':
      return (
        <MonoIcon
          src={`${ICONS_PATH}/simple-icons/${iconKey}.svg`}
          size={size}
        />
      )
    case 'logos':
      // Colored logo by default; `mono` renders it as a single-color glyph
      if (mono) {
        return (
          <MonoIcon
            src={src || `${ICONS_PATH}/logos/${iconKey}.svg`}
            size={size}
          />
        )
      }
      return (
        <img
          src={`${ICONS_PATH}/logos/${iconKey}.svg`}
          alt=''
          width={16}
          height={16}
        />
      )
    default:
      return ''
  }
}
