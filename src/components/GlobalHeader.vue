<script setup lang="ts">
import { computed} from "vue";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const cartStore = useCartStore();
const router = useRouter();
const logout = async () => {
  await auth.logout();
  router.push("/");
};
const goToAddFunds = () => router.push("/add-funds");
const userBalance = computed(() => auth.user?.u_credit ?? 0);
const goToCart = () => router.push("/cart");
</script>
<template>
  <header
  class="sticky top-5 z-40 w-[90%] md:w-[70%] lg:w-[75%] lg:max-w-screen-xl mx-auto rounded-2xl p-4 bg-white dark:bg-gray-800 shadow-md flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-4 sm:gap-0"
>
  <!-- Greeting -->
  <div class="flex items-center gap-3 bg-green-50 px-3 py-1 rounded-lg">
    <div class="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
      <svg xmlns="http://www.w3.org/2000/svg"
        class="h-5 w-5 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M5.121 17.804A9 9 0 1118.88 17.8M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    </div>

    <span class="font-semibold text-black">
      {{ auth.user?.name || "Guest" }}
    </span>
    <span class="text-sm font-bold text-green-600">
      ₱{{ Number(userBalance).toLocaleString() }}
    </span>

    <!-- Add Funds Button -->
    <button
      @click="goToAddFunds"
      class="bg-green-500 hover:bg-green-600 text-white rounded-full p-1 transition"
    >
      <svg xmlns="http://www.w3.org/2000/svg"
        class="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M12 4v16m8-8H4" />
      </svg>
    </button>
  </div>
  <div class="flex items-center gap-2 ">
    
  </div>
  <!-- Nav Links & Balance -->
  <div class="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-4 w-full sm:w-auto">
    <router-link
      to="/"
      class="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 truncate"
    >
      Home
    </router-link>

    <router-link
      to="/platform/facebook"
      class="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 truncate"
    >
      Services
    </router-link>

    <router-link
      to="/orders"
      class="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 truncate"
    >
      Orders
    </router-link>
    <router-link
        to="/refunded-transactions"
        class="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 truncate"
      >
        Refunds
    </router-link>
   <router-link
      to="/tickets"
      class="relative text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 truncate"
    >
      Tickets
      <span
        v-if="unreadTickets > 0"
        class="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full"
      >
        {{ unreadTickets }}
      </span>
    </router-link>
    
    <router-link to="/terms"
      class="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 truncate">
      TOS
    </router-link>

    <button @click="goToCart" class="relative btn btn-primary flex items-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m5-9v9m4-9v9m4-9l2 9" />
      </svg>
      <span v-if="cartStore.cartCount > 0"
        class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full"
      >
        {{ cartStore.cartCount }}
      </span>
    </button>

    <button class="btn btn-secondary" @click="logout" v-if="auth.user">
      Logout
    </button>
  </div>
</header>
</template>