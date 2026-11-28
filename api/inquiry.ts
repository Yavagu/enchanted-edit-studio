const studioEmail = 'thergfriends@gmail.com'
const keys = ['name', 'email', 'brand', 'social', 'budget', 'timeline', 'description'] as const
const limits = [120, 254, 120, 500, 120, 120, 2500]

export async function POST(request: Request) {
  const type = request.headers.get('content-type') || ''
  if (!type.includes('application/json')) return Response.json({ error: 'Expected a project inquiry.' }, { status: 415 })
  const raw = await request.text()
  if (raw.length > 10000) return Response.json({ error: 'The inquiry is too long.' }, { status: 413 })
  let form: Record<string, unknown>
  try { form = JSON.parse(raw); if (!form || typeof form !== 'object' || Array.isArray(form)) throw new Error() } catch { return Response.json({ error: 'Could not read the inquiry.' }, { status: 400 }) }
  const field = (k: string) => typeof form[k] === 'string' ? (form[k] as string).trim() : ''
  const email = field('email')
  const services = form.services
  if (keys.some((k, i) => field(k).length > limits[i]) || !field('name') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !field('budget') || !field('timeline') || field('description').length < 10 || !Array.isArray(services) || !services.length || services.length > 8 || services.some(s => typeof s !== 'string' || s.length > 80)) return Response.json({ error: 'Please check your name, email, services, budget, timeline, and project description.' }, { status: 422 })
  if (!process.env.RESEND_API_KEY || !process.env.INQUIRY_FROM_EMAIL) return Response.json({ status: 'email' })
  const text = ['New Enchanted Edit Studio inquiry', '', field('description'), '', `Name: ${field('name')}`, `Email: ${email}`, `Brand / channel: ${field('brand')}`, `Social link: ${field('social')}`, `Services: ${services.join(', ')}`, `Budget: ${field('budget')}`, `Timeline: ${field('timeline')}`].join('\n')
  try {
    const res = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.INQUIRY_FROM_EMAIL, to: [process.env.INQUIRY_TO_EMAIL || studioEmail], reply_to: email, subject: 'New Enchanted Edit Studio project inquiry', text }), signal: AbortSignal.timeout(9000) })
    if (res.ok) return Response.json({ status: 'sent' })
  } catch { /* offer the verified email route if the mail provider is unreachable */ }
  return Response.json({ error: 'Direct delivery is unavailable. You can still send your inquiry by email.' }, { status: 502 })
}
