<template>
  <div class="flex flex-col min-h-screen">

    <!-- PENDING STATE -->
    <div v-if="profile?.status === 'pending'" class="flex-1 relative overflow-hidden bg-gradient-to-b from-white to-gray-100">

      <!-- Red decorative curves -->
      <div class="absolute top-0 right-0 w-32 h-32 overflow-hidden pointer-events-none">
        <div class="absolute -top-8 -right-8 w-40 h-40 rounded-full border-[20px] border-brand-red opacity-20"></div>
      </div>
      <div class="absolute bottom-0 left-0 w-24 h-24 overflow-hidden pointer-events-none">
        <div class="absolute -bottom-8 -left-8 w-36 h-36 rounded-full border-[16px] border-brand-red opacity-20"></div>
      </div>

      <div class="px-6 pt-10 pb-8 max-w-lg mx-auto">

        <!-- Clipboard icon -->
        <div class="flex justify-center mb-5">
          <div class="w-24 h-24 relative">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
              <!-- Clipboard body -->
              <rect x="15" y="20" width="60" height="70" rx="6" stroke="#CC0000" stroke-width="4" fill="white"/>
              <!-- Clip top -->
              <rect x="35" y="12" width="30" height="16" rx="4" stroke="#CC0000" stroke-width="4" fill="white"/>
              <!-- Lines -->
              <line x1="28" y1="45" x2="58" y2="45" stroke="#CC0000" stroke-width="3" stroke-linecap="round"/>
              <line x1="28" y1="55" x2="52" y2="55" stroke="#CC0000" stroke-width="3" stroke-linecap="round"/>
              <line x1="28" y1="65" x2="48" y2="65" stroke="#CC0000" stroke-width="3" stroke-linecap="round"/>
              <!-- Clock circle overlay -->
              <circle cx="68" cy="70" r="16" fill="white" stroke="#CC0000" stroke-width="3"/>
              <line x1="68" y1="62" x2="68" y2="70" stroke="#CC0000" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="68" y1="70" x2="74" y2="74" stroke="#CC0000" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- Title -->
        <h1 class="text-3xl font-black text-brand-black text-center mb-3">Application Received!</h1>

        <!-- Under Review badge -->
        <div class="flex justify-center mb-4">
          <span class="bg-amber-100 text-brand-red font-bold text-sm px-5 py-2 rounded-full flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Under Review
          </span>
        </div>

        <!-- Description -->
        <p class="text-center text-brand-gray-600 text-base leading-relaxed mb-5">
          Your wholesale account application is under review.<br/>
          We typically respond within <strong class="text-brand-red">24 hours.</strong>
        </p>

        <!-- Email card -->
        <div class="bg-gray-100 rounded-2xl px-5 py-4 flex items-center gap-4 mb-7">
          <div class="w-10 h-10 flex-shrink-0 flex items-center justify-center">
            <svg class="w-8 h-8 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <div class="border-l border-brand-gray-300 pl-4">
            <p class="text-brand-gray-500 text-sm">You'll receive an email at</p>
            <p class="font-bold text-brand-black text-sm">{{ profile?.email }}</p>
            <p class="text-brand-gray-500 text-sm">once a decision is made.</p>
          </div>
        </div>

        <!-- What happens next -->
        <div class="flex items-center gap-3 mb-6">
          <div class="flex-1 h-px bg-brand-gray-300"></div>
          <span class="text-xs font-black tracking-widest text-brand-black uppercase">What Happens Next?</span>
          <div class="flex-1 h-px bg-brand-gray-300"></div>
        </div>

        <!-- 3-step tracker -->
        <div class="grid grid-cols-3 gap-2 mb-8">
          <!-- Step 1: Done -->
          <div class="text-center">
            <div class="flex justify-center mb-3 relative">
              <div class="w-14 h-14 rounded-full border-4 border-green-500 bg-white flex items-center justify-center">
                <svg class="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
              </div>
              <div class="absolute top-7 left-[calc(50%+28px)] right-0 h-0.5 bg-brand-gray-300"></div>
            </div>
            <p class="text-xs font-black text-brand-black leading-tight">Application<br/>Received</p>
            <p class="text-xs text-brand-gray-400 mt-1 leading-tight">Your application has been submitted successfully.</p>
          </div>
          <!-- Step 2: Active -->
          <div class="text-center">
            <div class="flex justify-center mb-3 relative">
              <div class="absolute top-7 right-[calc(50%+28px)] left-0 h-0.5 bg-brand-gray-300"></div>
              <div class="w-14 h-14 rounded-full bg-brand-red flex items-center justify-center shadow-lg">
                <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </div>
              <div class="absolute top-7 left-[calc(50%+28px)] right-0 h-0.5 bg-brand-gray-300"></div>
            </div>
            <p class="text-xs font-black text-brand-black leading-tight">Application<br/>Review</p>
            <p class="text-xs text-brand-gray-400 mt-1 leading-tight">Our team reviews your business information and verifies your account.</p>
          </div>
          <!-- Step 3: Locked -->
          <div class="text-center">
            <div class="flex justify-center mb-3 relative">
              <div class="absolute top-7 right-[calc(50%+28px)] left-0 h-0.5 bg-brand-gray-300"></div>
              <div class="w-14 h-14 rounded-full border-4 border-brand-gray-300 bg-white flex items-center justify-center">
                <svg class="w-7 h-7 text-brand-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
              </div>
            </div>
            <p class="text-xs font-black text-brand-black leading-tight">Full Access<br/>Unlocked</p>
            <p class="text-xs text-brand-gray-400 mt-1 leading-tight">Access our full product catalog, exclusive wholesale pricing and online ordering.</p>
          </div>
        </div>

        <!-- Need Help card -->
        <div class="bg-gray-100 rounded-2xl px-5 py-4 mb-5">
          <div class="flex items-center gap-3 mb-3">
            <svg class="w-9 h-9 text-brand-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            <div>
              <p class="font-bold text-brand-black text-sm">Need Help?</p>
              <p class="text-brand-gray-400 text-xs">Our team is here to assist you.</p>
            </div>
          </div>
          <div class="flex gap-2">
            <a href="tel:8188558833" class="flex-1 bg-brand-red text-white text-sm font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              (818) 855-8833
            </a>
            <a href="mailto:info@avesview.com" class="flex-1 border border-brand-gray-300 text-brand-gray-600 text-sm font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              info@avesview.com
            </a>
          </div>
        </div>

        <!-- Website pill -->
        <div class="flex justify-center">
          <a href="https://avesview.com" class="border border-brand-gray-300 text-brand-gray-500 text-sm px-6 py-2 rounded-full flex items-center gap-2 hover:border-brand-red hover:text-brand-red transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
            avesview.com
          </a>
        </div>

      </div>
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
