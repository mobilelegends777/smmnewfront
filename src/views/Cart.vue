<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useCartStore } from "@/stores/cart";
import { Trash2 } from "lucide-vue-next";
import OrderNotice from "@/components/OrderNotice.vue";
import axiosClient from '@/axios';

const cartStore = useCartStore();
const showOrderNotice = ref(false);

interface CartItem {
  id: number;
  service_id: number;
  service_name: string;
  price: number;
  quantity: number;
  social_link: string;
  total: number;
}

const selectedItems = ref<number[]>([]);

const cartItems = ref<CartItem[]>([]);
const isLoading = ref(false);
const error = ref('');

const fetchCart = async () => {
  isLoading.value = true;
  error.value = '';
  try {
    const res = await axiosClient.get('/api/cart');
    cartItems.value = res.data.data.map((item: any) => ({
      id: item.id,
      service_id: item.service_id,
      service_name: item.service?.name || 'Unknown Service',
      price: item.service?.price || 0,
      quantity: item.quantity,
      social_link: item.social_link,
      total: ((item.service?.price || 0) / 1000) * item.quantity, // <-- divide by 1000
    }));
    selectedItems.value = cartItems.value.map(item => item.id);
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Failed to fetch cart.';
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  showOrderNotice.value = true;
  fetchCart();
});

const totalPrice = computed(() =>
  cartItems.value
    .filter(item => selectedItems.value.includes(item.id)) // only checked items
    .reduce((sum, item) => sum + item.total, 0)
);
const removeItem = async (itemId: number) => {
  if (!confirm("Are you sure you want to remove this item from the cart?")) return;

  try {
    await axiosClient.delete(`/api/cart/${itemId}`); // Your backend route to delete item
    // Remove from front-end cart
    cartItems.value = cartItems.value.filter(item => item.id !== itemId);

    // Remove from selectedItems as well
    selectedItems.value = selectedItems.value.filter(id => id !== itemId);
    cartStore.fetchCartCount();
  } catch (err: any) {
    console.error(err);
    alert(err.response?.data?.message || "Failed to remove item from cart.");
  }
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <h1 class="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Your Cart</h1>

    <div v-if="isLoading" class="text-gray-500">Loading cart...</div>
    <div v-if="error" class="text-red-500">{{ error }}</div>

    <div v-if="!isLoading && cartItems.length === 0" class="text-gray-500">
      Your cart is empty.
    </div>

    <div
      v-for="item in cartItems"
      :key="item.id"
      class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-4 flex justify-between items-center"
      >

      <div class="flex items-start gap-3">

         <!-- Checkbox -->
         <input
            type="checkbox"
            :value="item.id"
            v-model="selectedItems"
            class="mt-2 w-5 h-5"
         />

         <div>
            <h2 class="font-semibold text-lg text-gray-900 dark:text-white">
            {{ item.service_name }}
            </h2>

            <p class="text-sm text-gray-500 dark:text-gray-300">
            Quantity: {{ item.quantity }}
            </p>

            <p class="text-sm text-gray-500 dark:text-gray-300">
            Link: {{ item.social_link }}
            </p>
         </div>

      </div>

      <div class="text-right">
         <p class="font-bold text-green-600 dark:text-green-400">
            ₱{{ item.total.toLocaleString() }}
         </p>
      </div>
      <div class="text-right">
         <button
            @click="removeItem(item.id)"
            class="text-red-500 hover:text-red-700 transition"
            title="Remove item"
            >
            <Trash2 class="w-5 h-5" />
         </button>
      </div>
      <div class="flex flex-col items-end gap-1 text-right">
         <p class="font-bold text-green-600 dark:text-green-400">
            ₱{{ ((item.price / 1000) * item.quantity).toLocaleString() }}
         </p>
      </div>
      </div>

    <div v-if="cartItems.length > 0" class="mt-6 text-right">
      <p class="text-xl font-bold text-gray-900 dark:text-white">
        Total: ₱{{ totalPrice.toLocaleString() }}
      </p>
      <button class="mt-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80 transition">
        Proceed to Checkout
      </button>
    </div>
    <OrderNotice
      :show="showOrderNotice"
      @close="showOrderNotice = false"
    />
  </div>
</template>