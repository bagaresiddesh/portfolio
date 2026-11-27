// Default core packages
import { Html, Head, Main, NextScript } from 'next/document'

/**
 * Content Security Policy
 *
 * The site is a static export (no server headers), so the policy is delivered
 * via <meta>. It is only applied to production builds because `next dev`
 * relies on eval() for hot reloading.
 *
 * Allowed third parties:
 * - Microsoft Clarity analytics (*.clarity.ms, c.bing.com)
 * - Portfolio images on S3
 * - Iconify icon API (badge icons)
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.clarity.ms https://c.bing.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://siddesh-bagare-portfolio.s3.ap-south-1.amazonaws.com https://api.iconify.design https://*.clarity.ms https://c.bing.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.clarity.ms https://c.bing.com",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests'
].join('; ')

const isProduction = process.env.NODE_ENV === 'production'

/**
 * Load custom scripts in <Head>
 *
 * @returns <Html>
 */
export default function Document () {
  return (
    <Html lang='en'>
      <Head>
        <link
          rel='apple-touch-icon'
          sizes='180x180'
          href='/favicon/favicon.png'
        />
        <link
          rel='icon'
          type='image/png'
          sizes='32x32'
          href='/favicon/favicon.png'
        />
        <link
          rel='icon'
          type='image/png'
          sizes='16x16'
          href='/favicon/favicon.png'
        />
        <link rel='manifest' href='/favicon/site.webmanifest' />
        <link
          rel='mask-icon'
          href='/favicon/favicon.png'
          color='#5bbad5'
        />{' '}
        <meta name='msapplication-TileColor' content='#da532c' />
        <meta name='theme-color' content='#ffffff' />
        {isProduction && (
          <meta httpEquiv='Content-Security-Policy' content={CSP} />
        )}
        <meta name='referrer' content='strict-origin-when-cross-origin' />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function (c, l, a, r, i, t, y) {
  c[a] =
    c[a] ||
    function () {
      ;(c[a].q = c[a].q || []).push(arguments)
    }
  t = l.createElement(r)
  t.async = 1
  t.src = 'https://www.clarity.ms/tag/' + i
  y = l.getElementsByTagName(r)[0]
  y.parentNode.insertBefore(t, y)
})(window, document, 'clarity', 'script', 'sksv2795f1')
`
          }}
        ></script>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
