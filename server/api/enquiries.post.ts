import { randomUUID } from 'node:crypto'
import { properties } from '../../app/data/properties'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body || typeof body !== 'object')
    throw createError({ statusCode: 400, statusMessage: 'Please complete the enquiry form.' })
  const { name, email, phone, message, date, propertyId } = body
  if (
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    name.length > 100 ||
    typeof email !== 'string' ||
    email.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.length > 3000
  ) {
    throw createError({
      statusCode: 400,
      statusMessage:
        'Please enter a valid name, email address and message (at least 10 characters).',
    })
  }
  if (phone !== undefined && (typeof phone !== 'string' || phone.length > 30))
    throw createError({ statusCode: 400, statusMessage: 'Please enter a valid phone number.' })
  if (propertyId !== undefined && !properties.some((property) => property.id === propertyId))
    throw createError({ statusCode: 400, statusMessage: 'This property could not be found.' })
  if (
    date &&
    (typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(Date.parse(date)) ||
      date < new Date().toLocaleDateString('en-CA'))
  )
    throw createError({
      statusCode: 400,
      statusMessage: 'Please choose a valid future viewing date.',
    })
  const id = randomUUID()
  await useStorage('data').setItem(`enquiries:${id}`, {
    id,
    name: name.trim(),
    email: email.trim(),
    phone: phone || '',
    message: message.trim(),
    date: date || null,
    propertyId: propertyId || null,
    createdAt: new Date().toISOString(),
    demo: true,
  })
  setResponseStatus(event, 201)
  return { success: true, id, demo: true }
})
