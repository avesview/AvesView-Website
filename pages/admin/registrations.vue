<template>
  <div>
    <!-- Filter tabs -->
    <div class="flex gap-2 mb-6 flex-wrap">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        @click="setTab(tab.value)"
        class="px-4 py-2 rounded text-sm font-medium transition-colors"
        :class="activeTab === tab.value ? 'bg-brand-red text-white' : 'bg-white text-brand-gray-600 hover:bg-brand-gray-50 border border-brand-gray-200'"
      >
        {{ tab.label }}
        <span v-if="tab.count !== undefined" class="ml-1 text-xs opacity-80">({{ tab.count }})</span>
      </button>
    </div>

    <div v-if="loading" class="text-center py-16 text-brand-gray-400">Loading...</div>
    <div v-else-if="filteredRegistrations.length === 0" class="card p-12 text-center text-brand-gray-400">No registrations found</div>

    <!-- Cards (mobile-friendly, replace table) -->
    <div v-else class="space-y-3">
      <div
        v-for="reg in filteredRegistrations"
        :key="reg.id"
        class="card overflow-hidden"
      >
        <!-- Row summary — always visible, clickable to expand -->
        <div
          class="px-4 pt-4 pb-3 cursor-pointer hover:bg-brand-gray-50 transition-colors"
          @click="toggleExpand(reg.id)"
        >
          <!-- Top row: avatar + name + status + chevron -->
          <div class="flex items-start gap-3">
            <div class="w-11 h-11 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span class="text-brand-red font-bold">{{ initials(reg.contact_name) }}</span>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <p class="font-bold text-brand-black">{{ reg.contact_name || '—' }}</p>
                <span :class="`badge-${reg.status}`">{{ reg.status }}</span>
              </div>
              <p class="text-brand-gray-600 text-sm mt-0.5">{{ reg.company_name || '—' }}</p>
              <p class="text-brand-gray-400 text-sm mt-0.5">{{ reg.email }}</p>
              <p class="text-brand-gray-400 text-xs mt-0.5">Applied {{ formatDate(reg.created_at) }}</p>
              <p v-if="reg.account_number" class="text-brand-gray-400 text-xs mt-0.5 font-mono">{{ formatAccountNumber(reg.account_number) }}</p>
            </div>
            <svg
              class="w-5 h-5 text-brand-gray-400 flex-shrink-0 mt-1 transition-transform duration-200"
              :class="expandedId === reg.id ? 'rotate-180' : ''"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            ><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </div>

          <!-- Action buttons below info -->
          <div class="flex gap-2 mt-3 ml-14" @click.stop>
            <button
              v-if="reg.status !== 'approved'"
              @click="updateStatus(reg.id, 'approved')"
              :disabled="actionLoading === reg.id"
              class="flex-1 text-sm font-semibold bg-green-100 text-green-700 hover:bg-green-200 px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
            >✓ Approve</button>
            <button
              v-if="reg.status !== 'denied'"
              @click="updateStatus(reg.id, 'denied')"
              :disabled="actionLoading === reg.id"
              class="flex-1 text-sm font-semibold bg-red-100 text-red-700 hover:bg-red-200 px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
            >✕ Deny</button>
            <span v-if="actionLoading === reg.id" class="text-brand-gray-400 text-sm self-center">Saving...</span>
          </div>
        </div>

        <!-- Expanded detail panel -->
        <div v-if="expandedId === reg.id" class="border-t border-brand-gray-100 bg-brand-gray-50 px-4 py-5">
          <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Contact Name</dt>
              <dd class="font-medium text-brand-black">{{ reg.contact_name || '—' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Company</dt>
              <dd class="font-medium text-brand-black">{{ reg.company_name || '—' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Email</dt>
              <dd class="font-medium text-brand-black">
                <a :href="`mailto:${reg.email}`" class="text-brand-red hover:underline">{{ reg.email }}</a>
              </dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Phone</dt>
              <dd class="font-medium text-brand-black">
                <a v-if="reg.phone" :href="`tel:${reg.phone}`" class="text-brand-red hover:underline">{{ reg.phone }}</a>
                <span v-else>—</span>
              </dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Business Type</dt>
              <dd class="font-medium text-brand-black capitalize">{{ reg.business_type?.replace(/-/g, ' ') || '—' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">EIN / Tax ID</dt>
              <dd class="font-mono font-medium text-brand-black">{{ reg.ein || '—' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Applied</dt>
              <dd class="font-medium text-brand-black">{{ formatDateLong(reg.created_at) }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Account Role</dt>
              <dd class="font-medium text-brand-black capitalize">{{ reg.role || 'customer' }}</dd>
            </div>
            <div>
              <dt class="text-brand-gray-400 text-xs uppercase tracking-wide mb-0.5">Account #</dt>
              <dd class="font-mono font-bold text-brand-black">{{ formatAccountNumber(reg.account_number) }}</dd>
            </div>
          </dl>

          <!-- Action bar in detail panel -->
          <div class="flex gap-3 mt-5 pt-4 border-t border-brand-gray-200">
            <button
              v-if="reg.status !== 'approved'"
              @click="updateStatus(reg.id, 'approved')"
              :disabled="actionLoading === reg.id"
              class="btn-primary text-sm py-2 px-5 disabled:opacity-50"
            >✓ Approve Account</button>
            <button
              v-if="reg.status !== 'denied'"
              @click="updateStatus(reg.id, 'denied')"
              :disabled="actionLoading === reg.id"
              class="text-sm font-semibold bg-red-600 text-white hover:bg-red-700 px-5 py-2 rounded-lg transition-colors disabled:opacity-50"
            >✕ Deny Account</button>
            <button
              v-if="reg.status !== 'pending'"
              @click="updateStatus(reg.id, 'pending')"
              :disabled="actionLoading === reg.id"
              class="text-sm font-semibold bg-brand-gray-200 text-brand-gray-700 hover:bg-brand-gray-300 px-5 py-2 rounded-lg transition-colors disabled:opacity-50"
            >↩ Reset to Pending</button>
            <span v-if="actionLoading === reg.id" class="text-brand-gray-400 text-sm self-center">Saving...</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin' })

const registrations = ref([])
const loading = ref(true)
const route = useRoute()
const router = useRouter()
const activeTab = ref(
  route.query.status && ['pending', 'approved', 'denied'].includes(route.query.status)
    ? route.query.status : 'all'
)
const actionLoading = ref(null)
const expandedId = ref(null)

const tabs = computed(() => [
  { value: 'all', label: 'All', count: registrations.value.length },
  { value: 'pending', label: 'Pending', count: registrations.value.filter(r => r.status === 'pending').length },
  { value: 'approved', label: 'Approved', count: registrations.value.filter(r => r.status === 'approved').length },
  { value: 'denied', label: 'Denied', count: registrations.value.filter(r => r.status === 'denied').length },
])

const filteredRegistrations = computed(() => {
  if (activeTab.value === 'all') return registrations.value
  return registrations.value.filter(r => r.status === activeTab.value)
})

function setTab(tab) {
  activeTab.value = tab
  expandedId.value = null
  router.replace({ query: tab === 'all' ? {} : { status: tab } })
}

function toggleExpand(id) {
  expandedId.value = expandedId.value === id ? null : id
}

function initials(name) {
  if (!name) return '?'
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatAccountNumber(num) {
  if (!num) return '—'
  return 'AC' + String(num).padStart(6, '0')
}

function formatDateLong(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

async function loadRegistrations() {
  loading.value = true
  try {
    registrations.value = await $fetch('/api/admin/profiles')
  } catch (e) { console.error(e) }
  loading.value = false
}

async function updateStatus(userId, status) {
  actionLoading.value = userId
  try {
    await $fetch('/api/admin/update-status', { method: 'POST', body: { userId, status } })
    const reg = registrations.value.find(r => r.id === userId)
    if (reg) reg.status = status
  } catch (err) { console.error(err) }
  finally { actionLoading.value = null }
}

onMounted(() => loadRegistrations())

useHead({ title: 'Registrations — Admin — AvesView' })
</script>
