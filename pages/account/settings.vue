<template>
  <div class="flex flex-col min-h-screen">
    <!-- Header -->
    <div class="bg-brand-black px-8 py-6">
      <h1 class="text-2xl font-black text-white">Settings</h1>
      <p class="text-brand-gray-400 text-sm mt-0.5">Manage your account information</p>
    </div>

    <div class="flex-1 p-8 max-w-2xl">

      <!-- Success / Error messages -->
      <div v-if="successMsg" class="card p-4 bg-green-50 border border-green-200 text-green-700 text-sm mb-6 flex items-center gap-2">
        <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        {{ successMsg }}
      </div>
      <div v-if="errorMsg" class="card p-4 bg-red-50 border border-red-200 text-red-700 text-sm mb-6">{{ errorMsg }}</div>

      <!-- Profile info -->
      <div class="card p-6 mb-6">
        <h2 class="font-bold text-brand-black mb-5">Account Information</h2>
        <form @submit.prevent="saveProfile" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">Contact Name</label>
              <input v-model="form.contact_name" type="text" class="input-field" />
            </div>
            <div>
              <label class="label">Company Name</label>
              <input v-model="form.company_name" type="text" class="input-field" />
            </div>
          </div>
          <div>
            <label class="label">Email Address</label>
            <input :value="profile?.email" type="email" class="input-field bg-brand-gray-50 cursor-not-allowed" disabled />
            <p class="text-xs text-brand-gray-400 mt-1">Email cannot be changed. Contact support if needed.</p>
          </div>
          <div>
            <label class="label">Phone Number</label>
            <input v-model="form.phone" type="tel" class="input-field" />
          </div>
          <div>
            <label class="label">Business Type</label>
            <select v-model="form.business_type" class="input-field">
              <option value="contractor">Contractor / Installer</option>
              <option value="it-company">IT Company</option>
              <option value="reseller">Reseller / Distributor</option>
              <option value="system-integrator">System Integrator</option>
              <option value="property-management">Property Management</option>
              <option value="government">Government / Municipality</option>
              <option value="education">Education / University</option>
              <option value="other">Other Business</option>
            </select>
          </div>
          <div>
            <label class="label">EIN / Tax ID <span class="text-brand-gray-400 font-normal">(optional)</span></label>
            <input v-model="form.ein" type="text" class="input-field" placeholder="XX-XXXXXXX" />
          </div>
          <button type="submit" :disabled="savingProfile" class="btn-primary">
            {{ savingProfile ? 'Saving...' : 'Save Changes' }}
          </button>
        </form>
      </div>

      <!-- Change password -->
      <div class="card p-6">
        <h2 class="font-bold text-brand-black mb-5">Change Password</h2>
        <form @submit.prevent="changePassword" class="space-y-4">
          <div>
            <label class="label">New Password</label>
            <input v-model="newPassword" type="password" minlength="8" class="input-field" placeholder="Minimum 8 characters" />
          </div>
          <div>
            <label class="label">Confirm New Password</label>
            <input v-model="confirmPassword" type="password" class="input-field" placeholder="Re-enter new password" />
          </div>
          <div v-if="passwordError" class="text-red-600 text-sm">{{ passwordError }}</div>
          <button type="submit" :disabled="savingPassword" class="btn-primary">
            {{ savingPassword ? 'Updating...' : 'Update Password' }}
          </button>
        </form>
      </div>

    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'member' })

const user = useSupabaseUser()
const router = useRouter()
const supabase = useSupabaseClient()
const { profile, loadProfile, refreshProfile } = useProfile()

watchEffect(() => {
  if (user.value === null) router.push('/login')
})

onMounted(() => loadProfile())

// Profile form
const form = reactive({ contact_name: '', company_name: '', phone: '', business_type: '', ein: '' })

watch(profile, (p) => {
  if (p) {
    form.contact_name = p.contact_name || ''
    form.company_name = p.company_name || ''
    form.phone = p.phone || ''
    form.business_type = p.business_type || ''
    form.ein = p.ein || ''
  }
}, { immediate: true })

const savingProfile = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

async function saveProfile() {
  savingProfile.value = true
  successMsg.value = ''
  errorMsg.value = ''
  try {
    const { error } = await supabase.from('profiles').update({
      contact_name: form.contact_name,
      company_name: form.company_name,
      phone: form.phone,
      business_type: form.business_type,
      ein: form.ein,
    }).eq('id', user.value.id)
    if (error) throw error
    await refreshProfile()
    successMsg.value = 'Profile updated successfully.'
    setTimeout(() => successMsg.value = '', 4000)
  } catch (e) {
    errorMsg.value = e.message
  } finally {
    savingProfile.value = false
  }
}

// Password form
const newPassword = ref('')
const confirmPassword = ref('')
const savingPassword = ref(false)
const passwordError = ref('')

async function changePassword() {
  passwordError.value = ''
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match.'
    return
  }
  savingPassword.value = true
  try {
    const { error } = await supabase.auth.updateUser({ password: newPassword.value })
    if (error) throw error
    newPassword.value = ''
    confirmPassword.value = ''
    successMsg.value = 'Password updated successfully.'
    setTimeout(() => successMsg.value = '', 4000)
  } catch (e) {
    passwordError.value = e.message
  } finally {
    savingPassword.value = false
  }
}

useHead({ title: 'Settings — AvesView' })
</script>
