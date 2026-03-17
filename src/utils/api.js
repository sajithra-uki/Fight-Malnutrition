// Using React proxy - calls go to http://localhost:5000 automatically
const BASE = '/api'

async function req(path, opts = {}) {
  const token = localStorage.getItem('token')
  const headers = {}
  if (token) headers.Authorization = 'Bearer ' + token
  if (!(opts.body instanceof FormData)) headers['Content-Type'] = 'application/json'

  let res, data
  try {
    res  = await fetch(BASE + path, { ...opts, headers })
    data = await res.json()
  } catch (err) {
    throw new Error('Cannot connect to server. Make sure the backend is running on port 5000.')
  }

  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const authAPI = {
  register: (d) => req('/auth/register', { method: 'POST', body: JSON.stringify(d) }),
  login:    (d) => req('/auth/login',    { method: 'POST', body: JSON.stringify(d) }),
  getMe:    ()  => req('/auth/me'),
}

export const productAPI = {
  getAll:   ()       => req('/products'),
  getById:  (id)     => req('/products/' + id),
  create:   (fd)     => req('/products',       { method: 'POST',   body: fd }),
  update:   (id, fd) => req('/products/' + id, { method: 'PUT',    body: fd }),
  remove:   (id)     => req('/products/' + id, { method: 'DELETE' }),
  imageUrl: (id)     => BASE + '/products/' + id + '/image',
}

export const orderAPI = {
  create:       (d)          => req('/orders',                   { method: 'POST', body: JSON.stringify(d) }),
  myOrders:     ()           => req('/orders/my-orders'),
  allOrders:    ()           => req('/orders'),
  updateStatus: (id, status) => req('/orders/' + id + '/status', { method: 'PUT',  body: JSON.stringify({ status }) }),
}

export const userAPI = {
  getProfile:    ()   => req('/users/profile'),
  updateProfile: (d)  => req('/users/profile', { method: 'PUT', body: JSON.stringify(d) }),
  allUsers:      ()   => req('/users'),
  remove:        (id) => req('/users/' + id,   { method: 'DELETE' }),
}

export const statsAPI = {
  get: () => req('/admin/stats'),
}
