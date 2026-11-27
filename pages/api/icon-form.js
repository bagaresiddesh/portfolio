const MAX_LENGTH = 100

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

  const isValidField = value =>
    typeof value === 'string' &&
    value.trim().length > 0 &&
    value.length <= MAX_LENGTH

  // Guard clause checks for prefix and icon,
  // and returns early if they are not found
  if (!isValidField(body.prefix) || !isValidField(body.icon)) {
    // Sends a HTTP bad request error code
    return res.status(400).json({ data: 'Please fill out both fields' })
  }

  // Found the data.
  // Sends a HTTP success code
  res.status(200).json({ prefix: body.prefix, icon: body.icon })
}
