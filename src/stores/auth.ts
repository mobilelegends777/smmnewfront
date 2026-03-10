import { defineStore } from "pinia";
import axiosClient from "@/axios";

interface User {
  id: number;
  name: string;
  email: string;
  u_credit?: number;
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
  }),
  actions: {
    async fetchUser() {
      try {
        const { data } = await axiosClient.get("/api/user"); // returns user if session active
        this.user = data;
      } catch {
        this.user = null;
      }
    },
    async logout() {
      try {
        await axiosClient.post("/client/logout"); // destroy session on server
      } catch (e) {
        console.error("Logout failed:", e);
      } finally {
        this.user = null; // clear client-side store
      }
    },
  },
});