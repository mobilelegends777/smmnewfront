<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import axiosClient from "@/axios";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

// Form state
const name = ref("");
const email = ref("");
const password = ref("");
const password_confirmation = ref("");

// Form errors
const errors = ref<{ [key: string]: string[] }>({});

// Loading state
const loading = ref(false);

// Submit function
const register = async () => {
  errors.value = {}

  // 🔴 FRONTEND VALIDATION
  if (password.value !== password_confirmation.value) {
    errors.value.password_confirmation = ["Passwords do not match."]
    return
  }

  loading.value = true

  try {
    await axiosClient.post("/register", {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value,
    })

    alert("Registered successfully!")
    router.push("/")

  } catch (error: any) {
    if (error.response?.data?.errors) {
      errors.value = error.response.data.errors
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-md mx-auto mt-20 p-6 bg-white dark:bg-gray-800 rounded shadow">
  <h2 class="text-xl font-bold mb-4 text-center text-gray-900 dark:text-gray-100">
    Register
  </h2>

  <div class="space-y-4">
    <div>
      <label class="block mb-1 font-semibold text-gray-700 dark:text-gray-300">Name</label>
      <input
        v-model="name"
        type="text"
        class="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
      />
      <p v-if="errors.name" class="text-red-500 text-sm">{{ errors.name[0] }}</p>
    </div>

    <div>
      <label class="block mb-1 font-semibold text-gray-700 dark:text-gray-300">Email</label>
      <input
        v-model="email"
        type="email"
        class="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
      />
      <p v-if="errors.email" class="text-red-500 text-sm">{{ errors.email[0] }}</p>
    </div>

    <div>
      <label class="block mb-1 font-semibold text-gray-700 dark:text-gray-300">Password</label>
      <input
        v-model="password"
        type="password"
        class="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
      />
      <p v-if="errors.password" class="text-red-500 text-sm">{{ errors.password[0] }}</p>
    </div>

    <div>
      <label class="block mb-1 font-semibold text-gray-700 dark:text-gray-300">Confirm Password</label>
      <input
        v-model="password_confirmation"
        type="password"
        class="w-full border px-3 py-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
      />
      <p v-if="errors.password_confirmation" class="text-red-500 text-sm">
        {{ errors.password_confirmation[0] }}
      </p>
    </div>

    <button
      @click="register"
      :disabled="loading"
      class="w-full bg-blue-500 dark:bg-blue-600 text-white py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700"
    >
      {{ loading ? "Registering..." : "Register" }}
    </button>

    <p class="text-sm text-gray-500 dark:text-gray-400 text-center mt-2">
      Already have an account?
      <router-link to="/login" class="text-blue-500 dark:text-blue-400 hover:underline">Login</router-link>
    </p>
  </div>
</div>
</template>