<template>
  <div class="min-h-screen bg-brand-gray-50">

    <!-- Mobile top bar -->
    <div class="lg:hidden bg-white border-b border-brand-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <NuxtLink to="/" class="flex items-center gap-2">
        <img src="/logo.jpg" alt="AvesView" class="h-7 object-contain" />
        <span class="text-brand-black text-sm font-semibold">Admin</span>
      </NuxtLink>
      <div class="flex items-center gap-3">
        <span class="text-brand-gray-500 text-sm">{{ pageTitle }}</span>
        <button @click="sidebarOpen = !sidebarOpen" class="text-brand-black p-1">
          <svg v-if="!sidebarOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile overlay -->
    <div v-if="sidebarOpen" class="lg:hidden fixed inset-0 bg-black/60 z-30" @click="sidebarOpen = false" />

    <div class="flex">
      <!-- Sidebar -->
      <aside
        class="bg-brand-black flex flex-col flex-shrink-0 fixed top-0 left-0 h-full z-40 w-64 transition-transform duration-300"
        :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
      >
        <!-- Logo — desktop -->
        <div class="hidden lg:flex p-6 border-b border-white/10 items-center gap-3">
          <NuxtLink to="/" class="flex items-center gap-3">
            <img src="/logo.jpg" alt="AvesView" class="h-8 object-contain" />
            <span class="text-white text-sm font-semibold">Admin Panel</span>
          </NuxtLink>
        </div>
        <!-- Mobile header in sidebar -->
        <div class="lg:hidden h-14 border-b border-white/10 flex items-center px-4">
          <span class="text-white text-sm font-semibold">Admin Panel</span>
          <button @click="sidebarOpen = false" class="ml-auto text-brand-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
          <NuxtLink to="/admin" class="admin-nav-link" :class="{ active: route.path === '/admin' }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2zm0 0V5a2 2 0 012-2h14a2 2 0 012 2v2M3 7h18"/></svg>
            Dashboard
          </NuxtLink>
          <NuxtLink to="/admin/registrations" class="admin-nav-link" :class="{ active: route.path.includes('/admin/registrations') }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0"/></svg>
            Registrations
          </NuxtLink>
          <NuxtLink to="/admin/orders" class="admin-nav-link" :class="{ active: route.path.includes('/admin/orders') }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
            Orders
          </NuxtLink>
          <NuxtLink to="/admin/products" class="admin-nav-link" :class="{ active: route.path.includes('/admin/products') }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
            Products
          </NuxtLink>
          <NuxtLink to="/admin/delivery-settings" class="admin-nav-link" :class="{ active: route.path.includes('/admin/delivery-settings') }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            Delivery Settings
          </NuxtLink>

          <div class="border-t border-white/10 my-3"></div>
          <NuxtLink to="/account" class="admin-nav-link" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            My Account
          </NuxtLink>
        </nav>

        <div class="p-4 border-t border-white/10">
          <button @click="logout" class="flex items-center gap-2 text-brand-gray-400 hover:text-white text-sm w-full transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            Sign Out
          </button>
        </div>
      </aside>

      <!-- Main content -->
      <div class="flex-1 min-w-0 lg:ml-64 flex flex-col min-h-screen">
        <!-- Desktop header -->
        <header class="hidden lg:flex bg-white border-b border-brand-gray-200 px-8 py-4 items-center justify-between">
          <h1 class="text-xl font-semibold text-brand-black">{{ pageTitle }}</h1>
          <div class="flex items-center gap-4">
            <NuxtLink to="/account" class="text-sm text-brand-gray-500 hover:text-brand-black">My Account</NuxtLink>
            <NuxtLink to="/" class="text-sm text-brand-red hover:underline">← View Site</NuxtLink>
          </div>
        </header>
        <main class="flex-1 p-4 lg:p-8 overflow-auto">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()
const supabase = useSupabaseClient()
const sidebarOpen = ref(false)

watch(() => route.path, () => { sidebarOpen.value = false })

const pageTitle = computed(() => {
  const map = {
    '/admin': 'Dashboard',
    '/admin/registrations': 'Registrations',
    '/admin/orders': 'Orders',
    '/admin/products': 'Products',
    '/admin/delivery-settings': 'Delivery Settings',
  }
  return map[route.path] || 'Admin'
})

async function logout() {
  await supabase.auth.signOut()
  await router.push('/login')
}
</script>

<style scoped>
.admin-nav-link {
  @apply flex items-center gap-3 px-3 py-2.5 rounded-lg text-brand-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-colors w-full;
}
.admin-nav-link.active {
  @apply bg-brand-red text-white;
}
</style>
