<script setup lang="ts">
import { ref, computed, onMounted } from "vue"
import axiosClient from "@/axios"

interface Announcement {
  id: number
  title: string
  message: string | null
  created_at: string
  group_id: string
  service?: any
}

const announcementToShow = ref<Announcement[]>([])
const showAnnouncementModal = ref(false)
const activeTab = ref("")

const groupedAnnouncements = computed(() => {
  const groups: Record<string, Announcement[]> = {}

  announcementToShow.value.forEach(a => {
    if (!groups[a.group_id]) {
      groups[a.group_id] = []
    }
    groups[a.group_id].push(a)
  })

  return groups
})

async function fetchActiveAnnouncements() {
  try {
    const res = await axiosClient.get("/api/announcements", {
      params: { status: 0 }
    })

    announcementToShow.value = res.data?.data || []

    if (announcementToShow.value.length) {
      activeTab.value = Object.keys(groupedAnnouncements.value)[0]
      showAnnouncementModal.value = true
    }

  } catch (err) {
    console.error("Failed to fetch announcements", err)
  }
}

function closeAnnouncement() {
  showAnnouncementModal.value = false
}

onMounted(() => {
  fetchActiveAnnouncements()
})
</script>

<template>
  <div v-if="showAnnouncementModal" class="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-20">
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-2xl p-6">

      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
          Announcements & Notices
        </h2>

        <button
          @click="closeAnnouncement"
          class="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <!-- Tabs -->
      <div class="flex border-b mb-4">
        <button
          v-for="(items, group) in groupedAnnouncements"
          :key="group"
          class="px-4 py-2 -mb-px font-medium border-b-2"
          :class="activeTab === group
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500'"
          @click="activeTab = group"
        >
          {{ group }}
        </button>
      </div>

      <!-- Content -->
      <div class="space-y-3 max-h-96 overflow-y-auto">
        <div
          v-for="item in groupedAnnouncements[activeTab]"
          :key="item.id"
          class="p-3 border rounded bg-gray-50 dark:bg-gray-700"
        >
          <div class="font-semibold text-red-600">
            {{ item.title }}
          </div>

          <div v-if="item.message" class="text-sm">
            {{ item.message }}
          </div>

          <div v-if="item.service" class="text-sm">
            {{ item.service.id }} - {{ item.service.name }} - ₱{{ item.service.price }}
          </div>
        </div>

        <div v-if="!groupedAnnouncements[activeTab]?.length" class="text-gray-500 text-sm">
          No announcements available.
        </div>
      </div>

      <div class="mt-4 text-right">
        <button
          @click="closeAnnouncement"
          class="px-4 py-1 bg-blue-500 text-white rounded"
        >
          Close
        </button>
      </div>

    </div>
  </div>
</template>