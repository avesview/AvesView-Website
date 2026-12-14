<template>
  <div class="bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8" style="background-image: url('/hero-bg-wide.webp'); min-height: 100dvh;">
    <div class="absolute inset-0 bg-black/50"></div>
    <!-- Card -->
    <div class="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">

      <!-- Logo + tagline -->
      <div class="text-center mb-4">
        <NuxtLink to="/">
          <img src="/logo.jpg" alt="AvesView" class="h-12 object-contain mx-auto" />
        </NuxtLink>
        <div class="flex items-center justify-center gap-2 mt-2">
          <div class="h-px w-8 bg-brand-red"></div>
          <span class="text-xs font-bold tracking-widest text-brand-gray-500 uppercase">Wholesale Low Voltage Supplier</span>
          <div class="h-px w-8 bg-brand-red"></div>
        </div>
      </div>

      <!-- Title -->
      <div class="text-center mb-4">
        <h1 class="text-2xl font-black text-brand-black">Wholesale Login</h1>
        <p class="text-brand-gray-400 text-sm mt-1">Access your AvesView wholesale account</p>
      </div>

      <!-- Notices -->
      <div v-if="route.query.verified" class="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
        <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        Email verified! Sign in to access your account.
      </div>
      <div v-if="route.query.error" class="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
        {{ errorMessages[route.query.error] || 'Something went wrong. Please try again.' }}
      </div>

      <!-- Form -->
      <form @submit.prevent="signIn" class="space-y-4">

        <!-- Email -->
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </span>
          <input
            v-model="email"
            type="email"
            required
            placeholder="Email Address"
            class="w-full border border-brand-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition"
          />
        </div>

        <!-- Password -->
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </span>
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            placeholder="Password"
            class="w-full border border-brand-gray-200 rounded-xl pl-12 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition"
          />
          <button type="button" @click="showPassword = !showPassword" class="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-400 hover:text-brand-gray-600">
            <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>
          </button>
        </div>

        <!-- Remember me + Forgot password -->
        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center gap-2 text-brand-gray-500 cursor-pointer">
            <input v-model="rememberMe" type="checkbox" class="rounded border-brand-gray-300 text-brand-red focus:ring-brand-red" />
            Remember me
          </label>
          <button type="button" @click="showForgot = true" class="text-brand-red hover:underline font-medium">Forgot your password?</button>
        </div>

        <!-- Error -->
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
          {{ error }}
        </div>

        <!-- Sign in button -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-brand-red hover:bg-red-700 text-white font-bold py-4 rounded-xl text-base transition flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
          {{ loading ? 'Signing in...' : 'Sign In →' }}
        </button>
      </form>

      <!-- Divider -->
      <div class="flex items-center gap-3 my-4">
        <div class="flex-1 h-px bg-brand-gray-200"></div>
        <span class="text-sm text-brand-gray-400">New to <strong class="text-brand-black">AvesView?</strong></span>
        <div class="flex-1 h-px bg-brand-gray-200"></div>
      </div>

      <!-- Apply button -->
      <NuxtLink
        to="/register"
        class="w-full border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white font-bold py-3.5 rounded-xl text-base transition flex items-center justify-center"
      >
        Apply for Wholesale Access
      </NuxtLink>

      <!-- Feature icons -->
      <div class="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-brand-gray-100">
        <div class="text-center">
          <div class="text-brand-red text-2xl mb-1">📦</div>
          <p class="text-xs text-brand-gray-500 font-medium leading-tight">Contractor<br/>Pricing</p>
        </div>
        <div class="text-center border-x border-brand-gray-100">
          <div class="text-brand-red text-2xl mb-1">🏭</div>
          <p class="text-xs text-brand-gray-500 font-medium leading-tight">Bulk<br/>Availability</p>
        </div>
        <div class="text-center">
          <div class="text-brand-red text-2xl mb-1">🎧</div>
          <p class="text-xs text-brand-gray-500 font-medium leading-tight">Dedicated<br/>Support</p>
        </div>
      </div>

    </div>
  <!-- Forgot Password Modal -->
  <div v-if="showForgot" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4" @click.self="showForgot = false">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
      <div v-if="!forgotSent">
        <h2 class="text-xl font-black text-brand-black mb-1">Forgot Password?</h2>
        <p class="text-brand-gray-500 text-sm mb-4">Enter your email and we'll send a reset link.</p>
        <form @submit.prevent="sendReset" class="space-y-3">
          <input v-model="forgotEmail" type="email" required placeholder="Your email address" class="w-full border border-brand-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red" />
          <div v-if="forgotError" class="text-red-600 text-sm">{{ forgotError }}</div>
          <button type="submit" :disabled="forgotLoading" class="w-full bg-brand-red text-white font-bold py-3 rounded-xl text-sm disabled:opacity-60">
            {{ forgotLoading ? 'Sending...' : 'Send Reset Link' }}
          </button>
          <button type="button" @click="showForgot = false" class="w-full text-brand-gray-400 text-sm py-2">Cancel</button>
        </form>
      </div>
      <div v-else class="text-center py-4">
        <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h3 class="font-bold text-brand-black mb-1">Check your email</h3>
        <p class="text-brand-gray-500 text-sm mb-4">A password reset link has been sent to <strong>{{ forgotEmail }}</strong>. Check your inbox.</p>
        <button @click="showForgot = false; forgotSent = false" class="text-brand-red text-sm font-semibold">Close</button>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const router = useRouter()
const supabase = useSupabaseClient()
const user = useSupabaseUser()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const showForgot = ref(false)
const forgotEmail = ref('')
const forgotLoading = ref(false)
const forgotError = ref('')
const forgotSent = ref(false)

async function sendReset() {
  forgotLoading.value = true
  forgotError.value = ''
  try {
    await $fetch('/api/auth/forgot-password', { method: 'POST', body: { email: forgotEmail.value } })
    forgotSent.value = true
  } catch (err) {
    forgotError.value = err?.data?.message || 'Something went wrong. Please try again.'
  } finally {
    forgotLoading.value = false
  }
}

const errorMessages = {
  'missing-token': 'Verification link is missing. Please request a new one.',
  'token-expired': 'Verification link has expired. Please register again.',
  'invalid-token': 'Invalid verification link.',
  'verification-failed': 'Email verification failed. Please try again.',
}

watchEffect(() => {
  if (user.value) router.push('/account')
})

async function signIn() {
  loading.value = true
  error.value = ''
  try {
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })
    if (signInError) throw signInError
    router.push('/account')
  } catch (err) {
    error.value = err.message === 'Email not confirmed'
      ? 'Please verify your email first. Check your inbox for the verification link.'
      : err.message || 'Sign in failed. Please try again.'
  } finally {
    loading.value = false
  }
}

useHead({ title: 'Sign In — AvesView Wholesale' })
</script>
