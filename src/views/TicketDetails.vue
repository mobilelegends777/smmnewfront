<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <!-- Back Button -->
    <button @click="goBack" class="mb-4 text-primary hover:underline">
      ← Back to Tickets
    </button>

    <!-- Ticket Info -->
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow mb-4">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Ticket #{{ ticket?.idtickets }} - {{ ticket?.ticket_type }}
      </h2>

      <p class="text-gray-700 dark:text-gray-300 mb-1">
        <strong>Reference ID:</strong> {{ ticket?.referenceid || '-' }}
      </p>
      <p class="text-gray-700 dark:text-gray-300 mb-1">
        <strong>Method:</strong> {{ ticket?.method || '-' }}
      </p>

      <p class="text-gray-700 dark:text-gray-300 mb-4">
        {{ ticket?.message }}
      </p>

      <!-- Ticket Screenshot -->
      <div v-if="ticket?.file" class="mb-4">
        <strong>Screenshot:</strong>
        <button
          @click="openModal(ticket.file)"
          class="ml-2 text-blue-500 hover:underline"
        >
          View
        </button>
      </div>
    </div>

    <!-- Replies -->
    <div  v-if="replies.length > 0"  class="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
      <h3 class="font-semibold mb-2 text-gray-900 dark:text-white">
        Comments
      </h3>

      <!-- Scrollable replies if more than 5 -->
      <div
        class="flex flex-col gap-2"
        :class="{'max-h-80 overflow-y-auto': replies.length > 5}"
      >
        <div
          v-for="reply in replies"
          :key="reply.id"
          class="p-3 rounded bg-gray-100 dark:bg-gray-700 flex items-center"
        >
          <div>
            <strong>{{ reply.sender }}:</strong> {{ reply.message }}
          </div>

          <div v-if="reply.image_url">
            <button
              @click="openModal(reply.image_url)"
              class="text-blue-500 hover:underline"
            >
              View file
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Reply Form -->
    <form @submit.prevent="sendReply" class="flex flex-col gap-2">
      <textarea
        v-model="newReply"
        placeholder="Write your reply..."
        class="border p-2 rounded bg-white dark:bg-gray-700 dark:text-white"
      ></textarea>

      <input type="file" @change="handleFileUpload" />

      <button
        type="submit"
        class="bg-primary text-white p-2 rounded w-32 hover:bg-primary-600 transition-colors"
      >
        Send Reply
      </button>
    </form>

    <!-- Modal for Images -->
    <div
      v-if="modalImage"
      class="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
      @click.self="modalImage = null"
    >
      <div class="bg-white dark:bg-gray-800 p-4 rounded shadow-lg max-w-full max-h-full">
        <img :src="modalImage" class="max-w-full max-h-[80vh]" />
        <button
          @click="modalImage = null"
          class="mt-2 text-red-500 hover:underline"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import axiosClient from "@/axios";

const route = useRoute();
const router = useRouter();

interface Ticket {
  idtickets: number;
  message: string;
  ticket_type: string;
  referenceid?: string;
  method?: string;
  file?: string;
  status: string
}


interface Reply {
  id: number;
  message: string;
  sender: string;
  image_url?: string | null;
}

const ticket = ref<Ticket | null>(null);
const replies = ref<Reply[]>([]);
const newReply = ref("");
const file = ref<File | null>(null);

const ticketId = route.params.id as string;

// Modal state
const showModal = ref(false);
const modalImage = ref("");

const openModal = (imgUrl: string) => {
  modalImage.value = imgUrl;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  modalImage.value = "";
};

const fetchTicket = async () => {
  const res = await axiosClient.get(`/api/tickets/${ticketId}`);
  ticket.value = res.data;
};

const fetchReplies = async () => {
  const res = await axiosClient.get(`/api/ticket-replies?ticket_id=${ticketId}`);
  replies.value = res.data;
};

const handleFileUpload = (e: Event) => {
  const target = e.target as HTMLInputElement;
  file.value = target.files?.[0] || null;
};

const sendReply = async () => {
  const formData = new FormData();
  formData.append("idtickets", ticketId);
  formData.append("message", newReply.value);
  formData.append("sender_type", "1");

  if (file.value) formData.append("file", file.value);

  const res = await axiosClient.post("/api/ticket-replies", formData);

  replies.value.push(res.data);
  newReply.value = "";
  file.value = null;

    // Clear the file input so the filename disappears
  const fileInput = document.querySelector<HTMLInputElement>('input[type="file"]');
  if (fileInput) fileInput.value = '';
};

const goBack = () => {
  router.push("/tickets");
};

onMounted(() => {
  fetchTicket();
  fetchReplies();
});
</script>