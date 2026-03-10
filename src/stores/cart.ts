// cart.ts
import { defineStore } from "pinia";
import axiosClient from "@/axios";

export const useCartStore = defineStore("cart", {
  state: () => ({
    cartCount: 0,
  }),

  actions: {
    async fetchCartCount() {
      try {
        const res = await axiosClient.get("/api/cart");
        this.cartCount = Array.isArray(res.data.data) ? res.data.data.length : 0;
      } catch (error) {
        console.warn("Cart count could not be fetched:", error);
        this.cartCount = 0; // reset safely
      }
    },
  },
});