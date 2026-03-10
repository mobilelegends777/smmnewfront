<script setup lang="ts">
const props = defineProps({
  show: Boolean
});

const emit = defineEmits(["close"]);

const closeModal = () => {
  emit("close");
};
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
  >
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl p-6">

      <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        Please Note
      </h2>

      <div class="text-sm text-gray-700 dark:text-gray-300 space-y-3 max-h-[400px] overflow-y-auto">

        <p>
          This system operates automatically. Once the required quantity is reached,
          the order will be marked as <b>Completed</b>.
        </p>

        <p>
          Please ensure your previous order has been fully processed before placing
          a new one on the same link or account.
        </p>

        <p>
          Avoid placing multiple orders on the same link or account simultaneously.
        </p>

        <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded">
          <b>CHECK YOUR LINK:</b> Ensure the provided link is correct.
        </div>

        <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded">
          <b>READ THE DESCRIPTION:</b> Understand the service before ordering.
        </div>

        <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded">
          <b>REVIEW SERVICE QUALITY:</b> Check service reputation.
        </div>

        <div class="bg-gray-100 dark:bg-gray-700 p-3 rounded">
          <b>SUBMIT A TICKET FOR DELAYS:</b> If not processed within 24 hours.
        </div>

        <div class="text-red-500 font-semibold mt-3">
          DON'TS ❌
        </div>

        <ul class="list-disc ml-5 space-y-1">
          <li>Multiple orders with the same link</li>
          <li>Orders using private accounts</li>
          <li>Changing account information during processing</li>
          <li>Wrong service type or wrong link</li>
        </ul>

        <p class="font-semibold text-red-500">
          Once your order gets Partial Status, no refill or refund for additional drops.
        </p>

      </div>

      <div class="flex justify-end mt-4">
        <button
          @click="closeModal"
          class="px-4 py-2 bg-primary text-white rounded hover:bg-primary/80"
        >
          I Understand
        </button>
      </div>

    </div>
  </div>
</template>