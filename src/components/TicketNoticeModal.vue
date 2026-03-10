<template>
  <div v-if="visible" class="fixed inset-0 z-50 flex items-center justify-center">
    
    <!-- Background -->
    <div class="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

    <!-- Modal -->
    <div class="relative bg-white dark:bg-gray-900 w-full max-w-3xl rounded shadow-lg">

      <!-- Header -->
      <div class="flex justify-between items-center bg-blue-600 text-white px-4 py-3 rounded-t">
        <h2 class="font-semibold">☐ Please Read Before Opening Ticket</h2>
        <button @click="closeModal" class="text-white text-xl">×</button>
      </div>

      <!-- Body -->
      <div class="p-5 text-sm text-gray-700 dark:text-gray-300 space-y-2 max-h-[400px] overflow-y-auto">

        <ol class="list-decimal ml-5 space-y-2">
          <li>Please read our 
            <a href="/terms" class="text-blue-500 underline">
               Terms and Conditions
            </a> before placing any orders.</li>
          <li>If an order has a <b>"cancel"</b> button, you are entitled to an automatic refund.</li>
          <li>Cancellations are not guaranteed once an order is placed.</li>
          <li>Include your order ID and action needed in support inquiries. Avoid general questions.</li>

          <li>
            Order may be canceled if:
            <ul class="list-disc ml-5">
              <li>Link was private or restricted by age/country.</li>
              <li>Link was incorrect — always test links in incognito mode.</li>
              <li>Server was full or under high load.</li>
            </ul>
          </li>

          <li>Manual payments require verification by our accounting team.</li>
          <li>No refills or refunds for services marked as "no refill".</li>
          <li>Do not open duplicate tickets — this slows down response time.</li>
          <li>Support is handled by real humans. AI Bot only assists on WhatsApp.</li>
          <li>For services like story views, post impressions, or watch hours, screenshots are required.</li>
          <li>We don’t guarantee profile visibility. Unfollows or unlikes cannot be reversed.</li>
          <li>Following these steps ensures faster, smoother support.</li>
          <li>Please maintain respect in all communication. Abusive behavior may result in suspension.</li>
        </ol>

        <!-- Checkbox -->
        <label class="flex items-center gap-2 mt-4">
          <input type="checkbox" v-model="dontShow" />
          Don't show again
        </label>

      </div>

      <!-- Footer -->
      <div class="flex justify-end p-4 border-t dark:border-gray-700">
        <button
          @click="closeModal"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          I Understand
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const visible = ref(false);
const dontShow = ref(false);

onMounted(() => {
    visible.value = true;
});

const closeModal = () => {
  if (dontShow.value) {
    localStorage.setItem("hideTicketNotice", "true");
  }

  visible.value = false;
};
</script>