<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps<{
  show: boolean;
}>();
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm"
  >
    <!-- Simple spinner -->
    <div class="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
  </div>
</template>