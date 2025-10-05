const STORAGE_KEY = 'rb_auth'

export function setAuth(token, role) {
  const payload = { token, role }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getAuth() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch (e) {
    return null
  }
}

export function getAuthToken() {
  const s = getAuth()
  return s?.token
}

export function getAuthUser() {
  return getAuth()
}
