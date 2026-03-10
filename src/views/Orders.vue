<script setup lang="ts">
import { ref, onMounted } from "vue";
import axiosClient from "@/axios";

interface Order {
  id: number;
  service_name: string;
  link: string;
  quantity: string | number;
  charge: string | number;
  status: string;
  created_at: string;
}

const orders = ref<Order[]>([]);
const isLoading = ref(false);
const error = ref("");
const currentPage = ref(1);
const totalPages = ref(1);
const search = ref("");

// Status filter
const statusOptions = [
  { label: "All", value: null },
  { label: "Completed", value: 1 },
  { label: "Cancelled", value: 3 },
  { label: "Pending", value: 0 },
  { label: "InProgress", value: 4 },
  { label: "Processing", value: 2 },
  { label: "Partial", value: 5 },
];
const selectedStatus = ref<number | null>(null);

// Fetch orders
const fetchOrders = async (page = 1) => {
  isLoading.value = true;
  error.value = "";

  try {
    const params: any = { page };

    if (selectedStatus.value !== null) {
      params.status = selectedStatus.value;
    }

    if (search.value) {
      params.search = search.value;
    }

    const res = await axiosClient.get("/api/client/orders", { params });

    orders.value = res.data.data;
    currentPage.value = res.data.current_page;
    totalPages.value = res.data.last_page;

  } catch (err: any) {
    console.error(err);
    error.value = err.response?.data?.message || "Failed to fetch orders.";
  } finally {
    isLoading.value = false;
  }
};

let searchTimeout: any;

const handleSearch = () => {
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    fetchOrders(1);
  }, 400);
};

// Filter by status
const filterByStatus = (statusValue: number | null) => {
  selectedStatus.value = statusValue;
  fetchOrders(1); // reset to first page when filtering
};

// Pagination
const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value) return;
  fetchOrders(page);
};

onMounted(() => fetchOrders());
</script>
<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <h1 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">My Orders</h1>
    <div class="mb-4 flex justify-between items-center">

      <input
        v-model="search"
        @input="handleSearch"
        type="text"
        placeholder="Search Order ID or Link..."
        class="w-full md:w-80 px-3 py-2 border rounded-md
              bg-white dark:bg-gray-800
              dark:text-white dark:border-gray-600"
      />

    </div>
      <!-- Status Pills -->
    <div class="flex gap-3 overflow-x-auto pb-6">
   <button
         v-for="status in statusOptions"
         :key="status.label"
         @click="filterByStatus(status.value)"
         class="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition"
         :class="status.value === selectedStatus
            ? 'bg-primary text-white shadow-lg'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'"
      >
         {{ status.label }}
   </button>
   </div>
    <div v-if="isLoading" class="text-center text-gray-500">Loading orders...</div>
    <div v-if="error" class="text-center text-red-500">{{ error }}</div>

    <div v-if="!isLoading && orders.length === 0" class="text-center text-gray-500">
      No orders found.
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="order in orders"
        :key="order.id"
        class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between"
      >
        <div>
          <h2 class="font-semibold text-lg text-gray-900 dark:text-white">
            {{ order.service_name }}
          </h2>
          <p class="text-sm text-gray-500 dark:text-gray-300">
            Order ID: {{ order.id }}
          </p>
          <p class="mt-1 text-gray-700 dark:text-gray-300 break-words">
            Link: 
            <a :href="order.link" target="_blank" class="text-blue-500 underline break-all">
               {{ order.link }}
            </a>
          </p>
          <p class="mt-1 font-bold text-green-600 dark:text-green-400">
            ₱{{ parseFloat(order.charge).toLocaleString() }} (Qty: {{ order.quantity }})
          </p>
          <p class="mt-1 text-sm font-medium">
            Status: 
            <span :class="{
              'text-green-600 dark:text-green-400': order.status.toLowerCase() === 'completed',
              'text-red-600 dark:text-red-400': order.status.toLowerCase() === 'cancelled',
              'text-yellow-500': order.status.toLowerCase() === 'pending'
            }">
              {{ order.status }}
            </span>
          </p>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Ordered At: {{ new Date(order.created_at).toLocaleString() }}
          </p>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="mt-6 flex justify-center gap-2">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-md disabled:opacity-50"
      >
        Prev
      </button>
      <span class="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-md">
        Page {{ currentPage }} / {{ totalPages }}
      </span>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-md disabled:opacity-50"
      >
        Next
      </button>
    </div>
  </div>
</template>