<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 flex flex-col md:flex-row gap-6">

    <!-- LEFT SIDE : PAYMENT LOGS -->
    <div v-if="paginatedPayments && paginatedPayments.length > 0" class="w-full md:w-1/3 flex flex-col gap-4">

      <h2 class="font-bold text-xl text-gray-900 dark:text-white">
        Payment Logs
      </h2>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <table class="w-full text-sm text-left">
          
          <!-- Table Header -->
          <thead class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
            <tr>
              <th class="px-3 py-2">ID</th>
              <th class="px-3 py-2">Amount</th>
              <th class="px-3 py-2">Date</th>
              <th class="px-3 py-2">Status</th>
              <th class="px-3 py-2 text-center">Details</th>
            </tr>
          </thead>

          <!-- Table Body -->
          <tbody>
            <tr
              v-for="payment in paginatedPayments"
              :key="payment.idpayment"
              class="border-t dark:border-gray-700"
            >
              <td class="px-3 py-2 font-semibold">
                #{{ payment.idpayment }}
              </td>

              <td class="px-3 py-2">
                ₱{{ Number(payment.amount).toLocaleString() }}
              </td>

              <td class="px-3 py-2">
                {{ new Date(payment.created_at).toLocaleDateString() }}
              </td>

              <td
                class="px-3 py-2 font-semibold"
                :class="{
                  'text-yellow-500': payment.status === 'pending',
                  'text-green-500': payment.status === 'paid',
                  'text-red-500': payment.status === 'declined'
                }"
              >
                {{ payment.status }}
              </td>

              <!-- ICON BUTTON -->
              <td class="px-3 py-2 text-center">
                <button
                  @click="openPayment(payment)"
                  class="text-blue-500 hover:text-blue-700"
                >
                  👁
                </button>
              </td>
            </tr>
          </tbody>

        </table>
        <div v-if="showPaymentModal" class="fixed inset-0 z-50 flex">
        <!-- BACKDROP -->
        <div
            class="absolute inset-0 bg-black/40 backdrop-blur-sm"
            @click="showPaymentModal = false"
          ></div>

          <!-- PANEL -->
          <div
            class="mr-auto relative w-full max-w-md h-full bg-white dark:bg-gray-900 shadow-xl p-6 overflow-y-auto transition-transform duration-300"
          >

            <!-- HEADER -->
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                💳 Payment Details
              </h2>
              <button
                @click="showPaymentModal = false"
                class="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>

            <!-- PAYMENT SUMMARY -->
            <div v-if="selectedPayment"
                class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6 flex justify-between items-center">

              <div>
                <p class="text-sm text-gray-500 dark:text-gray-300">Payment</p>
                <p class="font-semibold text-lg text-gray-900 dark:text-white">
                  #{{ selectedPayment.idpayment }}
                </p>
              </div>

              <div class="text-center">
                <p class="text-2xl font-bold text-gray-900 dark:text-white">
                  ₱{{ Number(selectedPayment.amount).toLocaleString() }}
                </p>

                <span
                  class="px-2 py-1 text-xs font-semibold rounded"
                  :class="{
                    'bg-yellow-100 text-yellow-700': selectedPayment.status === 'pending',
                    'bg-green-100 text-green-700': selectedPayment.status === 'paid',
                    'bg-red-100 text-red-700': selectedPayment.status === 'declined'
                  }"
                >
                  {{ selectedPayment.status }}
                </span>
              </div>

            </div>

            <!-- PAYMENT DETAILS -->
            <div v-if="selectedPayment" class="grid grid-cols-2 gap-y-3 text-sm">

              <div class="text-gray-500 dark:text-gray-400">Method</div>
              <div class="font-medium text-gray-900 dark:text-white">
                {{ selectedPayment.method }}
              </div>

              <div class="text-gray-500 dark:text-gray-400">Reference</div>
              <div class="text-gray-900 dark:text-white break-all">
                {{ selectedPayment.refno }}
              </div>

              <div class="text-gray-500 dark:text-gray-400">Date</div>
              <div class="text-gray-900 dark:text-white">
                {{ new Date(selectedPayment.created_at).toLocaleString() }}
              </div>

            </div>

            <!-- REMARKS -->
            <div
              v-if="selectedPayment && selectedPayment.remarks"
              class="mt-6 pt-4 border-t dark:border-gray-700"
            >
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Remarks
              </p>

              <p class="text-gray-900 dark:text-white text-sm">
                {{ selectedPayment.remarks }}
              </p>
            </div>

          </div>
        </div>
      </div>

      <!-- PAGINATION -->
      <div class="flex justify-between mt-2">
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

    <!-- No payment message -->
    <div v-else class="w-full md:w-1/3 flex flex-col gap-4 dark:text-gray-300 italic">
      You have no payment record.
    </div>

    <!-- RIGHT SIDE : ADD FUNDS FORM -->
    <div class="w-full md:w-2/3 flex flex-col gap-4 pt-6">

      <form
        @submit.prevent="submitPayment"
        class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow flex flex-col gap-3"
      >
        <h2 class="font-bold text-xl text-gray-900 dark:text-white">
          Add Funds
        </h2>

        <!-- Gateway -->
        <label class="font-semibold text-gray-700 dark:text-gray-300">
          Payment Gateway
        </label>

        <select v-model="gateway" class="border p-2 rounded dark:bg-gray-700 dark:text-white" required>
          <option value="">Select Gateway</option>
          <option v-for="g in gateways" :key="g.id" :value="g.id">
            {{ g.payment_name }}
          </option>
        </select>

        <!-- Amount -->
        <label class="font-semibold text-gray-700 dark:text-gray-300">
          Amount
        </label>

        <input
          v-model="amount"
          type="number"
          class="border p-2 rounded dark:bg-gray-700 dark:text-white"
          placeholder="Enter amount"
          min="10"
          required
        />
        <button
          type="submit"
          class="bg-secondary hover:bg-primary text-white p-2 rounded mt-2"
        >
          Submit Payment
        </button>

      </form>

    </div>
    <!-- QR PAYMENT MODAL -->
    <div v-if="showQRModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md shadow-lg">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Scan QR to Pay
        </h2>

        <div class="flex justify-center mb-4">
          <img
            v-if="selectedGateway?.payqr"
            :src="selectedGateway.payqr"
            class="w-96 h-96 object-contain"
          />
          <p v-else class="text-gray-500">No QR available</p>
        </div>

        <p class="text-center text-gray-600 dark:text-gray-300 mb-4">
          Amount: <b>₱{{ Number(amount).toLocaleString() }}</b>
        </p>

        <div class="flex justify-end gap-2">
          <button
            @click="showQRModal=false"
            class="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded"
          >
            Cancel
          </button>

          <button
            @click="() => { showQRModal = false; showReferenceModal = true; }"
            class="px-4 py-2 bg-primary text-white rounded"
          >
            Confirm Payment
          </button>
        </div>
      </div>
    </div>

    <!-- REFERENCE ID MODAL -->
    <div v-if="showReferenceModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md shadow-lg">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Enter Reference ID
        </h2>

        <input
          v-model="referenceId"
          type="text"
          placeholder="Reference / Order ID"
          class="border p-2 rounded w-full dark:bg-gray-700 dark:text-white mb-4"
        />

        <!-- Sample Image -->
        <div class="flex justify-center mb-4">
          <img
            v-if="selectedGateway?.pay_ss"
            :src="selectedGateway.pay_ss"
            class="w-96 h-96 object-contain"
          />
          <p v-else class="text-gray-500">No QR available</p>
        </div>

        <div class="flex justify-end gap-2">
          <button
            @click="showReferenceModal = false"
            class="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded"
          >
            Cancel
          </button>

          <button
            @click="verifyPayment"
            class="px-4 py-2 bg-primary text-white rounded"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import axiosClient from "@/axios";

interface Payment {
  idpayment:number
  amount:number
  status:string
  refno:string
  gateway_name:string
  remarks: string
  method: string
}
const showReferenceModal = ref(false)
const referenceId = ref("")

const selectedPayment = ref(null)
const showPaymentModal = ref(false)

const openPayment = (payment) => {
  selectedPayment.value = payment
  showPaymentModal.value = true
}

const verifyPayment = async () => {
  if (!referenceId.value) {
    alert("Please enter reference ID")
    return
  }
  console.log("gateway", selectedGateway.value.id)
  try {
    const payload = {
      gateway_id: selectedGateway.value.id,
      amount: amount.value,
      reference: referenceId.value,
    }

    await axiosClient.post("/api/payments/verify", payload)

    alert("Payment confirmed!")
    showReferenceModal.value = false
    showQRModal.value = false
    referenceId.value = ""

    fetchPayments() // refresh the payment logs
  } catch (err) {
    console.error(err)
    alert("Failed to verify payment")
  }
}
const showQRModal = ref(false)
const selectedGateway = ref<any | null>(null)

const payments = ref<Payment[]>([])

const currentPage = ref(1)
const perPage = 10

const totalPages = computed(() =>
  Math.ceil(payments.value.length / perPage)
)

const paginatedPayments = computed(() =>
  payments.value.slice((currentPage.value - 1) * perPage, currentPage.value * perPage)
)

const goToPage = (page:number) => {
  if(page >=1 && page <= totalPages.value){
    currentPage.value = page
  }
}

const fetchPayments = async () => {
  const res = await axiosClient.get("/api/payments/logs")
  payments.value = res.data.data
}

const gateways = ref<any[]>([])
const gateway = ref("")
const amount = ref("")

const fetchGateways = async () => {
  const res = await axiosClient.get("/api/gateways")
  gateways.value = res.data
}

const submitPayment = () => {
  const gw = gateways.value.find(g => Number(g.id) === Number(gateway.value));
  console.log("Selected Gateway:", gw);

  if(!gw){
    alert("Please select a gateway");
    return;
  }

  selectedGateway.value = gw;
  showQRModal.value = true;
}
onMounted(()=>{
  fetchPayments()
  fetchGateways()
})
</script>