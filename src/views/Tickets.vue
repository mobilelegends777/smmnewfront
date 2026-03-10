<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 flex flex-col md:flex-row gap-6">
    <TicketNoticeModal />
    <!-- LEFT SIDE: TICKETS LIST -->
  <div v-if="paginatedTickets && paginatedTickets.length > 0" class="w-full md:w-1/3 flex flex-col gap-4">
    <h2 class="font-bold text-xl mb-2 text-gray-900 dark:text-white">My Tickets</h2>

    <table class="min-w-full bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <thead class="bg-gray-100 dark:bg-gray-700">
        <tr>
          <th class="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">ID</th>
          <th class="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">Type</th>
          <th class="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">Method</th>
          <th class="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">Status</th>
          <th class="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ticket in paginatedTickets" :key="ticket.idtickets" class="border-b dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
          <td class="px-4 py-2 text-sm text-gray-900 dark:text-white">#{{ ticket.idtickets }}</td>
          <td class="px-4 py-2 text-sm text-gray-900 dark:text-white">{{ ticket.ticket_type }}</td>
          <td class="px-4 py-2 text-sm text-gray-900 dark:text-white">{{ ticket.method }}</td>
          <td class="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-300">{{ ticket.status_text }}</td>
          <td class="px-4 py-2">
            <button @click="openTicket(ticket.idtickets)" class="text-blue-500 hover:text-blue-700">🔍</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Pagination -->
    <div class="flex justify-between mt-2">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50"
      >
        Prev
      </button>

      <span class="px-3 py-1 rounded bg-primary text-white">
        {{ currentPage }} / {{ totalPages }}
      </span>

      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  </div>

  <!-- NO TICKETS -->
  <div v-else class="w-full md:w-1/3 flex flex-col gap-4 dark:text-gray-300 italic">
    You have no active tickets yet.
  </div>

  <!-- TICKET MODAL -->
  <div v-if="showTicketModal" class="fixed inset-0 z-50 flex">
    <!-- BACKDROP -->
    <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="showTicketModal = false"></div>

    <!-- PANEL -->
    <div class="ml-auto relative w-full max-w-md h-full bg-white dark:bg-gray-900 shadow-xl p-6 overflow-y-auto transition-transform duration-300">
      <!-- HEADER -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          📝 Ticket Details
        </h2>
        <button @click="showTicketModal = false" class="text-gray-500 hover:text-gray-700 text-xl">✕</button>
      </div>

      <div v-if="selectedTicket" class="space-y-3 text-sm">
        <p><b>ID:</b> #{{ selectedTicket.idtickets }}</p>
        <p><b>Type:</b> {{ selectedTicket.ticket_type }}</p>
        <p><b>Method:</b> {{ selectedTicket.method }}</p>
        <p v-if="selectedTicket.referenceid"><b>Reference:</b> {{ selectedTicket.referenceid }}</p>
        <p><b>Status:</b> {{ selectedTicket.status_text }}</p>
        <p><b>Message:</b> {{ selectedTicket.message }}</p>
      </div>

      <div class="mt-4 flex justify-end">
        <button
          @click="showTicketModal = false"
          class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
        >
          Close
        </button>
      </div>
    </div>
  </div>

    <!-- Right: Create Ticket + Selected Ticket -->
    <div class="w-full md:w-2/3 flex flex-col gap-4 overflow-y-auto max-h-[80vh] pt-6">
      <TicketHelpInfo />
      <!-- Create Ticket Form -->
      <form @submit.prevent="createTicket" class="flex flex-col gap-2 border p-4 rounded bg-gray-50 dark:bg-gray-800">
        <h2 class="font-bold text-xl mb-2 text-gray-900 dark:text-white">Create New Ticket</h2>

        <!-- Category Select -->
      <label class="font-semibold text-gray-700 dark:text-gray-300">Category</label>
      <select v-model="newTicketType" class="border p-2 rounded w-full bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:border-gray-600" required @change="updateServicesAndInputs">
      <option value="">--choose category--</option>
      <option value="Payment">Payment</option>
      <option value="Order">Order</option>
      <option value="Points">Points</option>
      <option value="Other">Other</option>
      </select>

      <!-- Conditional Reference / Order ID -->
      <div v-if="newTicketType === 'Payment'" class="mt-2">
      <label class="font-semibold text-gray-700 dark:text-gray-300">Reference ID</label>
      <input
         v-model="newTicketReference"
         type="text"
         placeholder="Enter Payment Reference ID"
         class="border p-2 rounded w-full bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:border-gray-600"
         required
      />
      </div>

      <div v-if="newTicketType === 'Order'" class="mt-2">
      <label class="font-semibold text-gray-700 dark:text-gray-300">Order ID</label>
      <input
         v-model="newTicketReference"
         type="text"
         placeholder="Enter Order ID"
         class="border p-2 rounded w-full bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:border-gray-600"
         required
      />
      </div>

      <!-- Conditional Payment Gateway (only if Payment) -->
      <div v-if="newTicketType === 'Payment'" class="mt-2">
      <label class="font-semibold text-gray-700 dark:text-gray-300">Payment Gateway</label>
      <select v-model="selectedGateway" class="border p-2 rounded w-full bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:border-gray-600" required>
         <option value="">--choose gateway--</option>
         <option v-for="gateway in gateways" :key="gateway.id" :value="gateway.payment_name">
            {{ gateway.payment_name }}
         </option>
      </select>
      </div>

      <!-- Service Select -->
      <label class="font-semibold text-gray-700 dark:text-gray-300 mt-2">Service</label>
      <select v-model="newTicketMethod" class="border p-2 rounded w-full bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:border-gray-600" required>
        <option value="">--choose service--</option>
        <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
      </select>

        <label class="font-semibold text-gray-700 dark:text-gray-300">Message</label>
        <textarea v-model="newTicketMessage" placeholder="Write something..." class="border p-2 rounded w-full bg-white text-gray-900 dark:bg-gray-700 dark:text-white dark:border-gray-600" required></textarea>

        <label class="font-semibold text-gray-700 dark:text-gray-300">Upload Screenshot</label>
        <input type="file" @change="handleFileUpload" />

        <button type="submit" class="bg-secondary hover:bg-primary text-white p-2 rounded mt-2 transition-colors">
         Create Ticket
        </button>
      </form>
      <!-- Selected Ticket Details -->
      <div v-if="selectedTicket" class="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h2 class="font-bold text-lg mb-2 text-gray-900 dark:text-white">
          Ticket #{{ selectedTicket.idtickets }}
        </h2>
        <p><strong>Message:</strong> {{ selectedTicket.message }}</p>
        <p><strong>Method:</strong> {{ selectedTicket.method }}</p>

        <hr class="my-2 border-gray-300 dark:border-gray-600" />

        <h3 class="font-semibold mb-2 text-gray-900 dark:text-white">Replies</h3>
        <div v-for="reply in replies" :key="reply.id" class="mb-2 p-2 border rounded bg-gray-100 dark:bg-gray-700">
          <strong>{{ reply.sender }}:</strong> {{ reply.message }}
          <div v-if="reply.image_url">
            <img :src="reply.image_url" alt="reply file" class="mt-1 max-w-xs rounded" />
          </div>
        </div>
      </div>

      <div v-else class="text-gray-500 dark:text-gray-300 text-center">
        Select a ticket to view details.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import axiosClient from "@/axios";
import TicketHelpInfo from "@/components/TicketHelpInfo.vue";
import TicketNoticeModal from "@/components/TicketNoticeModal.vue";

const router = useRouter();

interface Ticket {
  idtickets: number;
  message: string;
  method: string;
  ticket_type: string;
  referenceid?: string;
  status: number; // numeric status
  status_text?: string; // human-readable
}

interface Reply {
  id: number;
  message: string;
  sender: string;
  image_url: string | null;
}

const newTicketType = ref("");
const newTicketMethod = ref("");
const services = ref<string[]>([]);
const newTicketReference = ref(""); // Reference ID or Order ID
const selectedGateway = ref(""); // selected gateway
const gateways = ref<{ id: number; payment_name: string }[]>([]);

const updateServicesAndInputs = async () => {
  // Reset values on category change
  newTicketMethod.value = "";
  newTicketReference.value = "";
  selectedGateway.value = "";
  
  // Update services based on category
  switch (newTicketType.value) {
    case "Order":
      services.value = ["Speed Up", "Refill", "Cancel"];
      break;
    case "Payment":
      services.value = ["Refund", "Payment Issue", "Invoice"];
      // Fetch gateways from API
      await fetchGateways();
      break;
    case "Points":
      services.value = ["Redeem", "Check Balance"];
      break;
    case "Other":
      services.value = ["General Inquiry"];
      break;
    default:
      services.value = [];
      break;
  }
};

const openTicket = (ticketId: number) => {
  router.push(`/tickets/${ticketId}`);
};

// Fetch gateways
const fetchGateways = async () => {
  const res = await axiosClient.get("/api/gateways");
  gateways.value = res.data; // assuming {id, payment_name} from your controller
};

const tickets = ref<Ticket[]>([]);
const selectedTicket = ref<Ticket | null>(null);
const replies = ref<Reply[]>([]);
const newReply = ref("");
const file = ref<File | null>(null);

// New ticket inputs
const newTicketMessage = ref("");

// Pagination
const currentPage = ref(1);
const perPage = 10;
// Pagination
const totalPages = computed(() => Math.ceil(tickets.value.length / perPage));
const paginatedTickets = computed(() =>
  tickets.value.slice((currentPage.value - 1) * perPage, currentPage.value * perPage)
);
const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) currentPage.value = page;
};
// Fetch all tickets
const fetchTickets = async () => {
  const res = await axiosClient.get('/api/tickets', { params: { per_page: 50 } });
  tickets.value = res.data.data.map((t: Ticket) => ({
    ...t,
    status_text: mapStatus(t.status)
  }));
};

// Helper to map status number to text
const mapStatus = (status: number) => {
  switch (status) {
    case 1:
      return 'Open';
    case 2:
      return 'Replied';
    case 3:
      return 'Closed';
    default:
      return 'Unknown';
  }
};

// Handle file input
const handleFileUpload = (e: Event) => {
  const target = e.target as HTMLInputElement;
  file.value = target.files?.[0] || null;
};

// Create a new ticket
const createTicket = async () => {
  const formData = new FormData();
  formData.append("ticket_type", newTicketType.value);
  formData.append("message", newTicketMessage.value);
  formData.append("method", newTicketMethod.value);
  
  if (newTicketType.value === "Payment" && selectedGateway.value) {
    formData.append("gateway", selectedGateway.value);
  }
  
  if (newTicketReference.value) {
    formData.append("referenceid", newTicketReference.value);
  }
  
  if (file.value) formData.append("file", file.value);

  const res = await axiosClient.post("/api/tickets", formData);
  tickets.value.unshift(res.data);

  // Reset form
  newTicketMessage.value = "";
  newTicketType.value = "";
  newTicketMethod.value = "";
  newTicketReference.value = "";
  selectedGateway.value = "";
  file.value = null;

    // Clear the file input so the filename disappears
  const fileInput = document.querySelector<HTMLInputElement>('input[type="file"]');
  if (fileInput) fileInput.value = '';
  currentPage.value = 1;
};

onMounted(() => {
  fetchTickets();
});
</script>

<style scoped>
/* Optional: hide scrollbar for nicer look */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>