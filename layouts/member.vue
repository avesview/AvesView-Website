<template>
  <div class="min-h-screen bg-brand-gray-50">

    <!-- Mobile top bar -->
    <div class="lg:hidden bg-white border-b border-brand-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <NuxtLink to="/" class="flex items-center gap-2">
        <img src="/logo.jpg" alt="AvesView" class="h-7 object-contain" />
        <span class="text-brand-black text-sm font-semibold">Portal</span>
      </NuxtLink>
      <button @click="sidebarOpen = !sidebarOpen" class="text-brand-black p-1">
        <svg v-if="!sidebarOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <!-- Mobile overlay -->
    <div v-if="sidebarOpen" class="lg:hidden fixed inset-0 bg-black/60 z-30" @click="sidebarOpen = false" />

    <div class="flex">
      <!-- Sidebar -->
      <aside
        class="bg-brand-black flex flex-col flex-shrink-0 fixed top-0 left-0 h-full z-40 transition-transform duration-300 w-64"
        :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
      >
        <!-- Logo — desktop only (mobile has top bar) -->
        <div class="hidden lg:flex p-6 border-b border-white/10 items-center gap-3">
          <NuxtLink to="/" class="flex items-center gap-3">
            <img src="/logo.jpg" alt="AvesView" class="h-8 object-contain" />
            <span class="text-white text-sm font-semibold">Member Portal</span>
          </NuxtLink>
        </div>
        <!-- Mobile close spacer -->
        <div class="lg:hidden h-14 border-b border-white/10 flex items-center px-4">
          <span class="text-white text-sm font-semibold">Member Portal</span>
          <button @click="sidebarOpen = false" class="ml-auto text-brand-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Company info -->
        <div v-if="profile" class="px-4 py-4 border-b border-white/10">
          <p class="text-white font-semibold text-sm truncate">{{ profile.company_name }}</p>
          <p class="text-brand-gray-400 text-xs mt-0.5 truncate">{{ profile.contact_name }}</p>
          <div class="mt-2">
            <span
              :class="profile.status === 'approved' ? 'bg-green-900/60 text-green-400 border-green-700' : profile.status === 'denied' ? 'bg-red-900/60 text-red-400 border-red-700' : 'bg-amber-900/60 text-amber-400 border-amber-700'"
              class="text-xs font-semibold px-2 py-0.5 rounded border uppercase tracking-wide"
            >{{ profile.status === 'approved' ? 'Active' : profile.status === 'denied' ? 'Denied' : 'Pending Approval' }}</span>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
          <!-- Dashboard -->
          <NuxtLink v-if="isApproved" to="/account" class="member-nav-link" :class="{ active: route.path === '/account' }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2zm0 0V5a2 2 0 012-2h14a2 2 0 012 2v2M3 7h18"/></svg>
            Dashboard
          </NuxtLink>
          <div v-else class="member-nav-link-locked">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2zm0 0V5a2 2 0 012-2h14a2 2 0 012 2v2M3 7h18"/></svg>
            Dashboard
            <svg class="w-3.5 h-3.5 ml-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>

          <!-- Browse Products -->
          <NuxtLink v-if="isApproved" to="/products" class="member-nav-link" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
            Browse Products
          </NuxtLink>
          <div v-else class="member-nav-link-locked">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
            Browse Products
            <svg class="w-3.5 h-3.5 ml-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>

          <!-- My Orders -->
          <NuxtLink v-if="isApproved" to="/account/orders" class="member-nav-link" :class="{ active: route.path.includes('/account/orders') }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
            My Orders
          </NuxtLink>
          <div v-else class="member-nav-link-locked">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
            My Orders
            <svg class="w-3.5 h-3.5 ml-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>

          <!-- Shopping Cart -->
          <NuxtLink v-if="isApproved" to="/cart" class="member-nav-link" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-4H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            Shopping Cart
          </NuxtLink>
          <div v-else class="member-nav-link-locked">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-4H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            Shopping Cart
            <svg class="w-3.5 h-3.5 ml-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>

          <div class="border-t border-white/10 my-3"></div>

          <!-- Settings — always accessible -->
          <NuxtLink to="/account/settings" class="member-nav-link" :class="{ active: route.path.includes('/account/settings') }" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            Settings
          </NuxtLink>

          <!-- Admin Panel — only for admins -->
          <div v-if="isAdmin" class="border-t border-white/10 my-3"></div>
          <NuxtLink v-if="isAdmin" to="/admin" class="member-nav-link border border-brand-red/40 bg-brand-red/10" @click="sidebarOpen = false">
            <svg class="w-5 h-5 flex-shrink-0 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            <span class="text-brand-red font-semibold">Admin Panel</span>
          </NuxtLink>
        </nav>

        <!-- Sign out -->
        <div class="p-4 border-t border-white/10">
          <button @click="logout" class="flex items-center gap-2 text-brand-gray-400 hover:text-white text-sm w-full transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            Sign Out
          </button>
        </div>
      </aside>

      <!-- Main content -->
      <div class="flex-1 min-w-0 lg:ml-64">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const router = useRouter()
const supabase = useSupabaseClient()
const { profile, isApproved, isAdmin } = useProfile()
const sidebarOpen = ref(false)

// Close sidebar on route change
watch(() => route.path, () => { sidebarOpen.value = false })

async function logout() {
  await supabase.auth.signOut()
  router.push('/login')
}
</script>

<style scoped>
.member-nav-link {
  @apply flex items-center gap-3 px-3 py-2.5 rounded-lg text-brand-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-colors w-full;
}
.member-nav-link.active {
  @apply bg-brand-red text-white;
}
.member-nav-link-locked {
  @apply flex items-center gap-3 px-3 py-2.5 rounded-lg text-brand-gray-600 text-sm font-medium w-full cursor-not-allowed select-none;
}
</style>
