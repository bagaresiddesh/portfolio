const FIELDS = [
  'signOff',
  'fullName',
  'positionTitle',
  'phoneNumber',
  'companyName',
  'websiteUrl'
]
const MAX_LENGTH = 200

export default function handler (req, res) {
  // Only accept POST submissions
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ data: 'Method not allowed' })
  }

  // Get data submitted in request's body (may be missing or not an object)
  const body =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? req.body
      : {}

  // Guard clause checks for required fields (non-empty strings of sane length),
  // and returns early if they are not found
  const isValid = FIELDS.every(
    key =>
      typeof body[key] === 'string' &&
      body[key].trim().length > 0 &&
      body[key].length <= MAX_LENGTH
  )

  if (!isValid) {
    // Sends a HTTP bad request error code
    return res.status(400).json({ data: 'Please fill out all fields' })
  }

  // Only allow http(s) website URLs (blocks javascript:, data:, etc.)
  try {
    const { protocol } = new URL(body.websiteUrl)
    if (protocol !== 'http:' && protocol !== 'https:') throw new Error()
  } catch {
    return res.status(400).json({ data: 'Please enter a valid website URL' })
  }

  // Found the data.
  // Sends a HTTP success code
  res.status(200).json({
    signOff: body.signOff,
    fullName: body.fullName,
    positionTitle: body.positionTitle,
    phoneNumber: body.phoneNumber,
    companyName: body.companyName,
    websiteUrl: body.websiteUrl
  })
}
