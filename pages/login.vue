<template>
  <div class="min-h-screen bg-brand-gray-50 flex items-center justify-center py-16 px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <NuxtLink to="/">
          <img src="/logo.jpg" alt="AvesView" class="h-14 object-contain mx-auto mb-4" />
        </NuxtLink>
        <h1 class="text-3xl font-black text-brand-black">Sign In</h1>
        <p class="text-brand-gray-500 mt-2">Welcome back to AvesView Wholesale</p>
      </div>

      <div class="card p-8">
        <!-- Email verified notice -->
        <div v-if="route.query.verified" class="card p-3 bg-green-50 border border-green-200 text-green-700 text-sm mb-5 flex items-center gap-2">
          <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          Email verified! Sign in to access your account.
        </div>

        <!-- Error notice -->
        <div v-if="route.query.error" class="card p-3 bg-red-50 border border-red-200 text-red-700 text-sm mb-5">
          {{ errorMessages[route.query.error] || 'Something went wrong. Please try again.' }}
        </div>

        <form @submit.prevent="signIn" class="space-y-4">
          <div>
            <label class="label">Email Address</label>
            <input v-model="email" type="email" required class="input-field" placeholder="john@company.com" autofocus />
          </div>
          <div>
            <label class="label">Password</label>
            <input v-model="password" type="password" required class="input-field" placeholder="Your password" />
          </div>

          <div v-if="error" class="card p-3 bg-red-50 border border-red-200 text-red-700 text-sm">
            {{ error }}
          </div>

          <button type="submit" :disabled="loading" class="btn-primary w-full justify-center py-3.5 text-base">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>

          <p class="text-center text-sm text-brand-gray-500">
            Need an account?
            <NuxtLink to="/register" class="text-brand-red hover:underline">Apply for wholesale access</NuxtLink>
          </p>
        </form>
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
const loading = ref(false)
const error = ref('')

const errorMessages = {
  'missing-token': 'Verification link is missing. Please request a new one.',
  'token-expired': 'Verification link has expired. Please register again.',
  'invalid-token': 'Invalid verification link.',
  'verification-failed': 'Email verification failed. Please try again.',
}

// Redirect if already logged in
watchEffect(() => {
  if (user.value) router.push('/account')
})

async function signIn() {
  loading.value = true
  error.value = ''
  try {
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.value, password: password.value })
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

useHead({ title: 'Sign In — AvesView' })
</script>
