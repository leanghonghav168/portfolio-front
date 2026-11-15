export default defineNuxtRouteMiddleware((to) => {
  const { token, isAuthenticated } = useAuth()

  const isAdminRoute = to.path.startsWith('/admin')
  const isLoginPage = to.path === '/admin/login'

  // If trying to access any admin page without being authenticated, redirect to login
  if (isAdminRoute && !isLoginPage) {
    if (!token.value || !isAuthenticated.value) {
      return navigateTo({
        path: '/admin/login',
        query: { redirect: to.fullPath },
      })
    }
  }

  // If already logged in and visiting /admin/login, redirect to /admin dashboard
  if (isLoginPage && token.value && isAuthenticated.value) {
    return navigateTo('/admin')
  }
})
