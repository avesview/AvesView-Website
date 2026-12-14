<template>
  <div class="min-h-screen bg-brand-gray-50 flex items-center justify-center px-4">
    <div class="w-full max-w-md text-center">
      <NuxtLink to="/">
        <img src="/logo.jpg" alt="AvesView" class="h-12 object-contain mx-auto mb-8" />
      </NuxtLink>

      <!-- Verifying state -->
      <div v-if="state === 'loading'" class="card p-10">
        <svg class="w-10 h-10 text-brand-gray-300 animate-spin mx-auto mb-4" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
        <h2 class="text-xl font-bold text-brand-black">Verifying your email...</h2>
        <p class="text-brand-gray-400 text-sm mt-2">Just a moment.</p>
      </div>

      <!-- Success state -->
      <div v-else-if="state === 'success'" class="card p-10">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h2 class="text-2xl font-black text-brand-black mb-2">Email Verified!</h2>
        <p class="text-brand-gray-500 text-sm leading-relaxed mb-6">
          Your email has been confirmed. Your wholesale account application is now under review — typically approved within minutes to 24 hours.
        </p>
        <NuxtLink to="/account" class="btn-primary w-full justify-center py-3">
          Go to My Account →
        </NuxtLink>
      </div>

      <!-- Error state -->
      <div v-else-if="state === 'error'" class="card p-10">
        <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </div>
        <h2 class="text-2xl font-black text-brand-black mb-2">{{ errorTitle }}</h2>
        <p class="text-brand-gray-500 text-sm leading-relaxed mb-6">{{ errorMsg }}</p>
        <NuxtLink to="/register" class="btn-primary w-full justify-center py-3">
          Register Again
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const router = useRouter()
const state = ref('loading')
const errorTitle = ref('Verification Failed')
const errorMsg = ref('Something went wrong. Please try registering again.')

onMounted(async () => {
  // If redirected here after server-side verification
  if (route.query.verified) {
    state.value = 'success'
    return
  }

  const token = route.query.token

  if (!token) {
    errorTitle.value = 'Invalid Link'
    errorMsg.value = 'This verification link is missing a token.'
    state.value = 'error'
    return
  }

  try {
    await $fetch(`/api/auth/verify-email?token=${token}`)
    state.value = 'success'
  } catch (err) {
    const msg = err?.data?.message || err?.message || ''
    if (msg.includes('expired')) {
      errorTitle.value = 'Link Expired'
      errorMsg.value = 'This verification link has expired (24 hours). Please register again.'
    } else if (msg.includes('invalid')) {
      errorTitle.value = 'Invalid Link'
      errorMsg.value = 'This verification link is not valid.'
    } else {
      errorTitle.value = 'Verification Failed'
      errorMsg.value = 'Unable to verify your email. Please try again or contact support.'
    }
    state.value = 'error'
  }
})

useHead({ title: 'Verify Email — AvesView' })
</script>
