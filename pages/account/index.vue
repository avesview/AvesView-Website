<template>
  <div class="flex flex-col min-h-screen">

    <!-- PENDING STATE — full content area -->
    <div v-if="profile?.status === 'pending'" class="flex-1 flex flex-col items-center justify-center px-8 py-16 bg-brand-gray-50">
      <!-- Animated clock icon -->
      <div class="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center mb-8 shadow-lg">
        <svg class="w-12 h-12 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>

      <h1 class="text-3xl font-black text-brand-black mb-3 text-center">Pending Approval</h1>
      <p class="text-brand-gray-500 text-center max-w-md text-base leading-relaxed mb-10">
        Your wholesale account application is under review. We typically respond within <strong class="text-brand-black">24 hours</strong>. You'll receive an email at <strong class="text-brand-black">{{ profile?.email }}</strong> once a decision is made.
      </p>

      <!-- What happens next -->
      <div class="w-full max-w-lg bg-white rounded-2xl border border-brand-gray-200 shadow-sm p-6 mb-8">
        <h2 class="font-bold text-brand-black mb-4 text-sm uppercase tracking-wide">What happens next?</h2>
        <div class="space-y-4">
          <div class="flex items-start gap-4">
            <div class="w-8 h-8 rounded-full bg-brand-red text-white text-sm font-bold flex items-center justify-center flex-shrink-0">1</div>
            <div>
              <p class="font-semibold text-brand-black text-sm">Application Review</p>
              <p class="text-brand-gray-500 text-sm mt-0.5">Our team reviews your business information and verifies your account.</p>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="w-8 h-8 rounded-full bg-brand-gray-200 text-brand-gray-500 text-sm font-bold flex items-center justify-center flex-shrink-0">2</div>
            <div>
              <p class="font-semibold text-brand-black text-sm">Email Notification</p>
              <p class="text-brand-gray-500 text-sm mt-0.5">You'll receive an email with your approval status.</p>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="w-8 h-8 rounded-full bg-brand-gray-200 text-brand-gray-500 text-sm font-bold flex items-center justify-center flex-shrink-0">3</div>
            <div>
              <p class="font-semibold text-brand-black text-sm">Full Access Unlocked</p>
              <p class="text-brand-gray-500 text-sm mt-0.5">Browse all 89 SKUs with wholesale pricing and place orders.</p>
            </div>
          </div>
        </div>
      </div>

      <p class="text-sm text-brand-gray-400">
        Questions? Email us at
        <a href="mailto:info@avesview.com" class="text-brand-red hover:underline">info@avesview.com</a>
        or call <a href="tel:7025255000" class="text-brand-red hover:underline">702-525-5000</a>
      </p>
    </div>

    <!-- DENIED STATE -->
    <div v-else-if="profile?.status === 'denied'" class="flex-1 flex flex-col items-center justify-center px-8 py-16 bg-brand-gray-50">
      <div class="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mb-8">
        <svg class="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      <h1 class="text-3xl font-black text-brand-black mb-3">Application Not Approved</h1>
      <p class="text-brand-gray-500 text-center max-w-md mb-6">
        Unfortunately your application wasn't approved at this time. Please contact us to discuss.
      </p>
      <a href="mailto:info@avesview.com" class="btn-primary">Contact Us</a>
    </div>

    <!-- APPROVED STATE — full dashboard -->
    <div v-else-if="profile?.status === 'approved'" class="flex-1 flex flex-col">
      <!-- Header bar -->
      <div class="bg-brand-black px-8 py-6 border-b border-white/10">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-black text-white">Welcome back, {{ profile?.contact_name?.split(' ')[0] }}!</h1>
            <p class="text-brand-gray-400 text-sm mt-0.5">{{ profile?.company_name }}</p>
          </div>
          <div class="bg-green-900/50 border border-green-700 text-green-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
            Account Active
          </div>
        </div>
      </div>

      <div class="flex-1 p-8">
        <!-- Quick stats -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <NuxtLink to="/products" class="card p-5 hover:shadow-md transition-shadow group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
              </div>
              <div>
                <p class="text-2xl font-black text-brand-black">89</p>
                <p class="text-sm text-brand-gray-500">Products Available</p>
              </div>
            </div>
          </NuxtLink>
          <NuxtLink to="/account/orders" class="card p-5 hover:shadow-md transition-shadow group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
              </div>
              <div>
                <p class="text-2xl font-black text-brand-black">{{ orderCount }}</p>
                <p class="text-sm text-brand-gray-500">Total Orders</p>
              </div>
            </div>
          </NuxtLink>
          <NuxtLink to="/cart" class="card p-5 hover:shadow-md transition-shadow group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-4H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
              </div>
              <div>
                <p class="text-2xl font-black text-brand-black">{{ cartCount }}</p>
                <p class="text-sm text-brand-gray-500">Items in Cart</p>
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- Account details -->
        <div class="card p-6">
          <h2 class="font-bold text-brand-black mb-4">Account Details</h2>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt class="text-brand-gray-400">Contact Name</dt>
              <dd class="font-medium text-brand-black mt-0.5">{{ profile?.contact_name }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400">Company</dt>
              <dd class="font-medium text-brand-black mt-0.5">{{ profile?.company_name }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400">Email</dt>
              <dd class="font-medium text-brand-black mt-0.5">{{ profile?.email }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400">Phone</dt>
              <dd class="font-medium text-brand-black mt-0.5">{{ profile?.phone || '—' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400">Business Type</dt>
              <dd class="font-medium text-brand-black mt-0.5 capitalize">{{ profile?.business_type?.replace(/-/g, ' ') || '—' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400">Member Since</dt>
              <dd class="font-medium text-brand-black mt-0.5">{{ formatDate(profile?.created_at) }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div v-else class="flex-1 flex items-center justify-center">
      <svg class="w-8 h-8 text-brand-gray-300 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
    </div>

  </div>
</template>

<script setup>
definePageMeta({ layout: 'member' })

const user = useSupabaseUser()
const router = useRouter()
const supabase = useSupabaseClient()
const { profile, loadProfile } = useProfile()
const { cart } = useCart()

watchEffect(() => {
  if (user.value === null) router.push('/login')
})

onMounted(() => loadProfile())

const orderCount = ref(0)
const cartCount = computed(() => cart.value?.reduce((sum, i) => sum + i.qty, 0) || 0)

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

useHead({ title: 'My Account — AvesView' })
</script>
