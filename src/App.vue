<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";
import GlobalHeader from "@/components/GlobalHeader.vue";
import LoadingOverlay from "./components/LoadingOverlay.vue";
import { useAuthStore } from "@/stores/auth";

const route = useRoute();

// Start with loading true
const loading = ref(true);

// Finish loading after a short delay (simulate pre-loading)
// onMounted(() => setTimeout(() => (loading.value = false), 200));

// Reactive header visibility
const showNavbar = computed(() => route.meta.hideNavbar !== true);
const showGlobalHeader = computed(() => route.meta.hideGlobalHeader !== true);
import { useCartStore } from "@/stores/cart";

const cartStore = useCartStore();
const authStore = useAuthStore();

onMounted(() => {
  setTimeout(() => (loading.value = false), 200);
});

// 👇 WATCH LOGIN STATE
watch(
  () => authStore.user,
  (user) => {
    if (user) {
      cartStore.fetchCartCount();
    } else {
      cartStore.cartCount = 0;
    }
  },
  { immediate: true }
);
</script>

<template>
  <!-- Always show loading overlay first -->
  <LoadingOverlay :show="loading" />

  <!-- Render app only when loading is finished -->
  <div v-if="!loading">
    <Navbar v-if="showNavbar" />
    <GlobalHeader v-if="showGlobalHeader" />
    <router-view />
  </div>
</template>