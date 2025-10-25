export default defineEventHandler(async (event) => {
  const cookie: { counter?: number } = JSON.parse(getCookie(event, 'my-counter') || '{}')
  cookie.counter = (cookie?.counter || 0) + 1
  setCookie(event, 'my-counter', JSON.stringify(cookie), {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
  })
  return { count: cookie.counter }
})
