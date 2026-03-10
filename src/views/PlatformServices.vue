<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import axiosClient from "@/axios"; // your axios instance
import { useCartStore } from "@/stores/cart";
import AnnouncementsModal from "@/components/AnnouncementsModal.vue"

const cartStore = useCartStore();

interface Service {
  id: number;
  serviceid: string;
  name: string;
  price: number;
  category?: string;
}

const route = useRoute();
const searchKeyword = ref("");
const cart = ref<Service[]>([]);

//i modal
const showDescriptionModal = ref(false);

// Modal state
const showModal = ref(false);
const selectedService = ref<any | null>(null);
const socialLink = ref("");
const quantity = ref(1);

const currentPage = ref(1);
const lastPage = ref(1);
const perPage = 50;


// Open modal (used by both Add to Cart & Buy)
const openModal = (service: any, action: "cart" | "buy") => {
  selectedService.value = service;
  quantity.value = service.min;
  socialLink.value = "";
  showModal.value = true;

  // Optional: store action type if needed later
  currentAction.value = action;
};

const currentAction = ref<"cart" | "buy">("cart");

const totalPrice = computed(() => {
  if (!selectedService.value) return 0;
  return (selectedService.value.price / 1000) * quantity.value;
});

const confirmAction = async () => {
  if (!socialLink.value) {
    alert("Please enter your social media link");
    return;
  }

  if (!selectedService.value) return;

  const payload = {
    service_id: selectedService.value.id,
    quantity: quantity.value,
    social_link: socialLink.value,
  };

  try {
    if (currentAction.value === "cart") {
      // Save to cart table
      const res = await axiosClient.post("/api/cart", payload);
      alert(`Added to cart! Total: ₱${(res.data.total_price).toLocaleString()}`);
      cartStore.fetchCartCount();
    } else {
      // Buy Now: you can redirect to checkout and pass the payload
      await axiosClient.post("/api/cart", payload); // optional: add to cart first
      window.location.href = "/checkout"; // or use router.push("/checkout")
    }

    // Close modal
    showModal.value = false;
    quantity.value = 1;
    socialLink.value = "";
  } catch (err: any) {
    console.error(err);
    alert(err.response?.data?.message || "Failed to add to cart.");
  }
};


const openDescription = (service: any) => {
  selectedService.value = service;
  showDescriptionModal.value = true;
};

const closeDescription = () => {
  showDescriptionModal.value = false;
};
// // Add to Cart
// const addToCart = (service: Service) => {
//   if (!cart.value.find(s => s.id === service.id)) {
//     cart.value.push(service);
//   }
// };

// Buy Now
const buyNow = (service: Service) => {
  // For now, we can just add it to cart and redirect to checkout
  addToCart(service);
  router.push("/checkout"); // redirect to checkout page
};

const platforms = [
  { name: "facebook", label: "Facebook" },
  { name: "instagram", label: "Instagram" },
  { name: "youtube", label: "YouTube" },
  { name: "tiktok", label: "TikTok" },
  { name: "twitter", label: "Twitter" },
  { name: "linkedin", label: "LinkedIn" },
];

const currentPlatform = computed(() => route.params.name);

const services = ref([]);
const isLoading = ref(false);
const error = ref("");

// Fetch services from backend
// Fetch services from backend with pagination & search

// const fetchServices = async (page = 1) => {
//   if (!currentPlatform.value) return;

//   isLoading.value = true;
//   error.value = "";
//   try {
//     const res = await axiosClient.get("/api/services", {
//       params: {
//         platform: currentPlatform.value,
//         search: searchKeyword.value || undefined,
//         page,
//       },
//     });

//     services.value = res.data.data || [];
//     currentPage.value = res.data.current_page || 1;
//     lastPage.value = res.data.last_page || 1;
//   } catch (err: any) {
//     console.error(err);
//     error.value = err.response?.data?.message || "Failed to fetch services.";
//   } finally {
//     isLoading.value = false;
//   }
// };

const fetchServices = async (page = 1) => {
  if (!currentPlatform.value) return;

  isLoading.value = true;
  error.value = "";

  try {
    const res = await axiosClient.get("/api/clientget/services", {
      params: {
        platform: currentPlatform.value,
        search: searchKeyword.value || undefined,
        active: 1,
        page: page,
      },
    });

    services.value = res.data.data;
    currentPage.value = res.data.current_page;
    lastPage.value = res.data.last_page;

  } catch (err: any) {
    console.error(err);
    error.value = err.response?.data?.message || "Failed to fetch services.";
  } finally {
    isLoading.value = false;
  }
};

const goToPage = (page: number) => {
  if (page < 1 || page > lastPage.value) return;

  currentPage.value = page;
  fetchServices(page);
};

// Fetch on mount
onMounted(() => fetchServices(1));

// Watch for platform or keyword changes
watch([() => route.params.name, searchKeyword], () => {
  currentPage.value = 1;
  fetchServices(1);
});
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">

      <!-- Pills Section -->
      <div class="pt-10 pb-6 px-4">
        <div class="flex justify-center overflow-x-auto no-scrollbar">
          <div class="inline-flex gap-3 bg-gray-100 dark:bg-gray-800 p-2 rounded-full min-w-max">
            <router-link
              v-for="platform in platforms"
              :key="platform.name"
              :to="`/platform/${platform.name}`"
              class="px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap"
              :class="platform.name === currentPlatform
                ? 'bg-primary text-white shadow-lg scale-105'
                : 'text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700'"
            >
              {{ platform.label }}
            </router-link>
          </div>
        </div>
      </div>

    <!-- Page Title -->
     
    <div class="px-6 pb-12 text-center">
      <h1 class="text-3xl font-bold mb-4 text-gray-900 dark:text-white capitalize">
        {{ currentPlatform }} Services
      </h1>
      <p class="text-gray-600 dark:text-gray-300">
        Browse your {{ currentPlatform }} services below.
      </p>
    </div>
    <div class="px-6 pb-6 text-center">
      <input
        type="text"
        v-model="searchKeyword"
        placeholder="Search services..."
        class="w-full sm:w-1/2 p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
    <AnnouncementsModal />
    <!-- Services Grid -->
    <div class="px-6 pb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-if="isLoading" class="col-span-full text-center text-gray-500">
          Loading services...
        </div>

        <div v-if="error" class="col-span-full text-center text-red-500">
          {{ error }}
        </div>

        <div
          v-for="service in services"
          :key="service.id"
          class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition relative flex flex-col justify-between"
        >
          <div>
            <h2 class="font-semibold text-lg text-gray-900 dark:text-white">
              {{ service.name }}
            </h2>
            <p class="text-sm text-gray-500 dark:text-gray-300">
              ID: {{ service.id }}
            </p>
            <p class="mt-2 font-bold text-green-600 dark:text-green-400">
              ₱{{ service.price.toLocaleString() }}
            </p>
          </div>
          <div class="mt-4 flex justify-end gap-2">
            <button @click="openDescription(service)" class="w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition text-xs" title="View Description">i</button>
            <button @click="openModal(service, 'cart')" class="px-3 py-1 bg-primary text-white rounded-md hover:bg-primary/80 transition">Add to Cart</button>
            <button @click="openModal(service, 'buy')" class="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-500 transition">Order Now</button>
          </div>
        </div>

        <div v-if="!isLoading && services.length === 0" class="col-span-full text-gray-500">
          No services found for {{ currentPlatform }}.
        </div>
      </div>

      <!-- Pagination Controls -->
      <div class="flex justify-center gap-2 py-6">
        <button
          @click="goToPage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50"
        >
          Prev
        </button>

        <span class="px-3 py-1 rounded-md bg-primary text-white">
          {{ currentPage }} / {{ lastPage }}
        </span>

        <button
          @click="goToPage(currentPage + 1)"
          :disabled="currentPage === lastPage"
          class="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    <!-- ORDER MODAL -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md shadow-lg">

        <!-- Service Name -->
        <h2 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          {{ selectedService?.name }}
        </h2>

        <div class="space-y-4">

          <!-- Social Link -->
          <div>
            <label class="block text-sm mb-1 text-gray-700 dark:text-gray-300">
              Social Media Link
            </label>
            <input
              v-model="socialLink"
              type="text"
              placeholder="Enter link"
              class="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600"
            />
          </div>

          <!-- Quantity -->
          <div>
            <label class="block text-sm mb-1 text-gray-700 dark:text-gray-300">
              Quantity
            </label>
            <input
              v-model.number="quantity"
              type="number"
              :min="selectedService?.min || 1"
              class="w-full p-2 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600"
            />
          </div>

          <!-- Total -->
          <div class="text-right font-semibold text-gray-900 dark:text-white">
            Total: ₱{{ totalPrice.toLocaleString() }}
          </div>

          <!-- Buttons -->
          <div class="flex justify-end gap-2 pt-2">
            <button
              @click="showModal = false"
              class="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded-md hover:bg-gray-400 dark:hover:bg-gray-600 transition"
            >
              Cancel
            </button>
            <button
              @click="confirmAction"
              class="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80 transition"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Description Modal -->
      <div
        v-if="showDescriptionModal"
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <div
          class="bg-white dark:bg-gray-800 w-full max-w-md rounded-xl shadow-lg p-6 relative"
        >
          <!-- Close Button -->
          <button
            @click="closeDescription"
            class="absolute top-3 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-white"
          >
            ✕
          </button>

          <h2 class="text-xl font-bold mb-2 text-gray-900 dark:text-white">
            {{ selectedService?.name }}
          </h2>

          <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Service ID: {{ selectedService?.serviceid }}
          </p>

          <p class="text-gray-700 dark:text-gray-300">
            {{ selectedService?.desc || "No description available." }}
          </p>

          <div class="mt-4 text-right">
            <button
              @click="closeDescription"
              class="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/80 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
  </div>
</template>