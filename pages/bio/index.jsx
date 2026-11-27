import Head from 'next/head'
import Bio from '../../components/sections/bio/bio'
import Color from '../../components/utils/page.colors.util'
import colors from '../../content/bio/_colors.json'
import settings from '../../content/_settings.json'

/**
 * Route: /bio
 * Static bio data page. Intentionally not linked from the home page.
 */
export default function BioPage () {
  return (
    <>
      <Head>
        <title>{`Bio Data | ${settings.name}`}</title>
        <meta
          name='description'
          content={`Bio data of ${settings.name}: personal details and photographs.`}
        />
      </Head>
      <Color colors={colors} />
      <Bio />
    </>
  )
}
