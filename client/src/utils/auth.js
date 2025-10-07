// small helpers to store/get user (no JWT)
const USER_KEY = "event_app_user";

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser() {
  const v = localStorage.getItem(USER_KEY);
  return v ? JSON.parse(v) : null;
}

export function clearUser() {
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  return !!getUser();
}

export function isAdmin() {
  const u = getUser();
  return u && (u.role === "ADMIN" || u.role === "admin");
}
