<template>
  <div class="bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8" style="background-image: url('/hero-bg-wide.webp'); min-height: 100dvh;">
    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">
      <!-- Logo -->
      <div class="text-center mb-5">
        <NuxtLink to="/"><img src="/logo.jpg" alt="AvesView" class="h-10 object-contain mx-auto" /></NuxtLink>
        <div class="flex items-center justify-center gap-2 mt-2">
          <div class="h-px w-8 bg-brand-red"></div>
          <span class="text-xs font-bold tracking-widest text-brand-gray-500 uppercase">Wholesale Low Voltage Supplier</span>
          <div class="h-px w-8 bg-brand-red"></div>
        </div>
      </div>

      <!-- Success -->
      <div v-if="success" class="text-center py-6">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h2 class="text-2xl font-black text-brand-black mb-2">Password Updated!</h2>
        <p class="text-brand-gray-500 text-sm mb-6">Your password has been changed successfully.</p>
        <NuxtLink to="/login" class="btn-primary w-full justify-center py-3">Sign In Now →</NuxtLink>
      </div>

      <!-- Invalid token -->
      <div v-else-if="tokenError" class="text-center py-6">
        <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <h2 class="text-xl font-black text-brand-black mb-2">Link Expired</h2>
        <p class="text-brand-gray-500 text-sm mb-6">This reset link has expired or is invalid. Please request a new one.</p>
        <NuxtLink to="/login" class="btn-primary w-full justify-center py-3">Back to Login</NuxtLink>
      </div>

      <!-- Reset form -->
      <div v-else>
        <div class="text-center mb-5">
          <h1 class="text-2xl font-black text-brand-black">Set New Password</h1>
          <p class="text-brand-gray-400 text-sm mt-1">Choose a strong password for your account</p>
        </div>

        <form @submit.prevent="submit" class="space-y-4">
          <div class="relative">
            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </span>
            <input v-model="password" :type="showPw ? 'text' : 'password'" minlength="8" required placeholder="New Password" class="w-full border border-brand-gray-200 rounded-xl pl-12 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition" />
            <button type="button" @click="showPw = !showPw" class="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </button>
          </div>
          <div class="relative">
            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </span>
            <input v-model="confirm" :type="showPw ? 'text' : 'password'" required placeholder="Confirm New Password" class="w-full border border-brand-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition" />
          </div>
          <div v-if="error" class="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">{{ error }}</div>
          <button type="submit" :disabled="loading" class="w-full bg-brand-red hover:bg-red-700 text-white font-bold py-4 rounded-xl text-base transition disabled:opacity-60 flex items-center justify-center gap-2">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            {{ loading ? 'Updating...' : 'Update Password →' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })
const route = useRoute()
const token = route.query.token
const tokenError = ref(!token)
const success = ref(false)
const loading = ref(false)
const error = ref('')
const password = ref('')
const confirm = ref('')
const showPw = ref(false)

async function submit() {
  error.value = ''
  if (password.value !== confirm.value) { error.value = 'Passwords do not match.'; return }
  if (password.value.length < 8) { error.value = 'Password must be at least 8 characters.'; return }
  loading.value = true
  try {
    await $fetch('/api/auth/reset-password', { method: 'POST', body: { token, password: password.value } })
    success.value = true
  } catch (err) {
    error.value = err?.data?.message || 'Failed to reset password. The link may have expired.'
  } finally { loading.value = false }
}
useHead({ title: 'Reset Password — AvesView' })
</script>
