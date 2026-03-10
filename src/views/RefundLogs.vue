<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import axiosClient from "@/axios";

interface Refund {
  id: number;
  orderid: string;
  user_name: string;
  rfnd_amount: number;
  status: string;
  date: string;
  date_manila?: string;
  date_ordered?: string;
  date_ordered_manila?: string;
}

const refunds = ref<Refund[]>([]);
const perPage = ref(10);
const currentPage = ref(1);
const totalPages = ref(1);
const totalRefunded = ref(0);
const search = ref("");

const fetchRefunds = async () => {
  try {
    const res = await axiosClient.get("/api/client/refunds", {
      params: {
        per_page: perPage.value,
        page: currentPage.value,
        search: search.value
      }
    });

    refunds.value = res.data.data;
    totalPages.value = res.data.last_page;
    totalRefunded.value = res.data.total_refunded;

  } catch (err) {
    console.error(err);
    alert("Failed to fetch refunds");
  }
};

let searchTimeout: any;

const handleSearch = () => {
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    currentPage.value = 1;
    fetchRefunds();
  }, 400);
};

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    fetchRefunds();
  }
};

onMounted(() => fetchRefunds());
const getAfterBalance = (r: any) => {
  const b = parseFloat(r.b_balance) || 0;
  const a = parseFloat(r.rfnd_amount) || 0;
  return b + a;
};
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">Refunded Transactions</h1>

    <p class="mb-4 font-semibold text-green-600">
      Total Refunded: ₱{{ totalRefunded.toLocaleString() }}
    </p>

   <div class="overflow-x-auto w-full">

      <div class="flex justify-between items-center mb-4">

         <input
            v-model="search"
            @input="handleSearch"
            type="text"
            placeholder="Search Order ID or Status..."
            class="border px-3 py-2 rounded w-72
                  bg-white dark:bg-gray-700
                  dark:text-white dark:border-gray-600"
         />

      </div>

      <table class="min-w-full table-fixed bg-white dark:bg-gray-800 rounded-lg shadow">
         <thead class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
            <tr>
               <th class="w-1/6 px-3 py-2 text-left">Order ID</th>
               <th class="w-1/6 px-3 py-2 text-left">Amount</th>
               <th class="w-1/6 px-3 py-2 text-left">Status</th>
               <th class="w-1/6 px-3 py-2 text-left">Refund Date</th>
               <th class="w-1/6 px-3 py-2 text-left">Ordered Date</th>
               <th class="w-1/6 px-3 py-2 text-left">Balance Before</th>
               <th class="w-1/6 px-3 py-2 text-left">Balance After</th>
            </tr>
         </thead>
         <tbody>
            <tr v-for="r in refunds" :key="r.id" class="border-t dark:border-gray-700">
               <td class="px-3 py-2">{{ r.orderid }}</td>
               <td class="px-3 py-2">₱{{ Number(r.rfnd_amount).toLocaleString() }}</td>
               <td class="px-3 py-2">{{ r.status }}</td>
               <td class="px-3 py-2">{{ r.date_manila }}</td>
               <td class="px-3 py-2">{{ r.date_ordered_manila }}</td>
               <td class="px-3 py-2">₱{{ Number(r.b_balance).toLocaleString() }}</td>
               <td class="px-3 py-2">₱{{ getAfterBalance(r).toLocaleString() }}</td>
            </tr>
         </tbody>
         </table>
   </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex justify-between mt-4">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
      >
        Prev
      </button>
      <span class="px-3 py-1 bg-primary text-white rounded">
        {{ currentPage }} / {{ totalPages }}
      </span>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700"
      >
        Next
      </button>
    </div>
  </div>
</template>