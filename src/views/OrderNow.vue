<script setup lang="ts">
import { h } from "vue";
import { ref, computed, onMounted } from "vue"
import axiosClient from "@/axios"; // your axios instance
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";
import AnnouncementsModal from "@/components/AnnouncementsModal.vue"

/* ----------------------------------
   STATE
-----------------------------------*/

const auth = useAuthStore();
const router = useRouter();
const userBalance = ref(0);

console.log(auth)
const logout = async () => {
  await auth.logout();
  router.push("/");
};

const fetchUserInfo = async () => {
  try {
    const res = await axiosClient.get("/api/user"); // hits the existing /api/user
    auth.user = res.data; // update auth store
    console.log("BALANCE")
    console.log(res.data.u_credit)
    userBalance.value = res.data.u_credit ?? 0; // get balance from u_credit
  } catch (err) {
    console.error("Failed to fetch user info:", err);
  }
};

onMounted(() => {
  fetchUserInfo();
});

/* ---------------------------
   Social Media SVG Components
----------------------------*/

// Facebook
const FacebookIcon = {
  name: "FacebookIcon",
  render() {
    return h(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 320 512", class: "w-12 h-12" },
      h("path", { fill: "currentColor", d: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S306.8 0 273.28 0c-73.19 0-121.17 44.38-121.17 124.72v70.62H80v92.66h72.11V512h94.75V288z" })
    );
  }
};

// Instagram
const InstagramIcon = {
  name: "InstagramIcon",
  render() {
    return h(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 448 512", class: "w-12 h-12" },
      h("path", { fill: "currentColor", d: "M224.1 141c-63.6 0-115 51.4-115 115s51.4 115 115 115 115-51.4 115-115-51.4-115-115-115zm0 190c-41.4 0-75-33.6-75-75s33.6-75 75-75 75 33.6 75 75-33.6 75-75 75zm146.4-194.1c0 14.9-12 26.9-26.9 26.9-14.9 0-26.9-12-26.9-26.9 0-14.9 12-26.9 26.9-26.9 14.9 0 26.9 12 26.9 26.9zM398.8 80c-1.7-35.7-9.9-67.5-36.3-93.9S313.3-22.5 277.6-24.2c-35.7-1.7-142.8-1.7-178.5 0-35.7 1.7-67.5 9.9-93.9 36.3S-14.3 80-16 115.7c-1.7 35.7-1.7 142.8 0 178.5 1.7 35.7 9.9 67.5 36.3 93.9s58.2 34.6 93.9 36.3c35.7 1.7 142.8 1.7 178.5 0 35.7-1.7 67.5-9.9 93.9-36.3s34.6-58.2 36.3-93.9c1.7-35.7 1.7-142.8 0-178.5zM224.1 338c-63.6 0-115-51.4-115-115s51.4-115 115-115 115 51.4 115 115-51.4 115-115 115z" })
    );
  }
};

// Twitter
const TwitterIcon = {
  name: "TwitterIcon",
  render() {
    return h(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", class: "w-12 h-12" },
      h("path", { fill: "currentColor", d: "M459.4 151.7c.32 4.5 .32 9.1 .32 13.7 0 139.1-105.9 299.4-299.4 299.4-59.5 0-114.9-17.3-161.3-47.1 8.4.97 16.8 1.44 25.5 1.44 49.4 0 94.9-16.8 131-45-46.2-.97-84.8-31.2-98.1-72.8 6.4 .97 12.8 1.44 19.6 1.44 9.5 0 18.8-1.28 27.6-3.84-48.3-9.7-84.3-52.2-84.3-103.1v-1.28c14.3 7.9 30.7 12.7 48.2 13.2-28.6-19.1-47.4-51.9-47.4-89 0-19.5 5.2-37.7 14.3-53.4 52 63.9 129.7 105.8 217.2 110.1-1.6-7.8-2.5-15.9-2.5-24.2 0-58.4 47.4-105.8 105.8-105.8 30.4 0 57.9 12.8 77.2 33.3 24.2-4.8 47-13.5 67.6-25.6-7.9 24.7-24.7 45.6-46.6 58.7 21.3-2.5 41.6-8.1 60.5-16.2-14.1 21-31.9 39.5-52.4 54.3z" })
    );
  }
};

// LinkedIn
const LinkedinIcon = {
  name: "LinkedinIcon",
  render() {
    return h(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 448 512", class: "w-12 h-12" },
      h("path", { fill: "currentColor", d: "M100.28 448H7.4V148.9h92.88zm-46.44-340C24.16 108 0 83.85 0 53.67 0 23.49 24.16 0 53.84 0s53.84 24.16 53.84 53.67c0 30.18-24.16 54.33-53.84 54.33zM447.9 448h-92.68V302.4c0-34.7-.7-79.3-48.3-79.3-48.3 0-55.7 37.7-55.7 76.7V448h-92.7V148.9h89.1v40.8h1.3c12.4-23.5 42.6-48.3 87.7-48.3 93.8 0 111.1 61.7 111.1 141.9V448z" })
    );
  }
};

// YouTube
const YouTubeIcon = {
  name: "YouTubeIcon",
  render() {
    return h(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 576 512", class: "w-12 h-12" },
      h("path", { fill: "currentColor", d: "M549.655 124.083c-6.281-23.665-24.79-42.205-48.512-48.516C457.463 64 288 64 288 64s-169.462 0-213.143 11.567c-23.72 6.311-42.23 24.851-48.512 48.516C16 168.63 16 256 16 256s0 87.37 10.345 131.917c6.282 23.665 24.791 42.205 48.512 48.516C118.538 448 288 448 288 448s169.462 0 213.143-11.567c23.721-6.311 42.23-24.851 48.512-48.516C560 343.37 560 256 560 256s0-87.37-10.345-131.917zM232 334V178l142 78-142 78z" })
    );
  }
};

// TikTok
const TikTokIcon = {
  name: "TikTokIcon",
  render() {
    return h(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 448 512", class: "w-12 h-12" },
      h("path", { fill: "currentColor", d: "M448,209.9v77.1a139.7,139.7,0,0,1-138.6-1V390a97,97,0,1,1-97-97,96.2,96.2,0,0,1,6.1.2V171.7h69.3v119.7A139.7,139.7,0,0,0,448,209.9Z" })
    );
  }
};

/* ---------------------------
   Platforms Array
----------------------------*/
const platforms = [
  { name: "Facebook", color: "bg-blue-600 text-white", icon: FacebookIcon, link: "/platform/facebook" },
  { name: "Instagram", color: "bg-pink-500 text-white", icon: InstagramIcon, link: "/platform/instagram", },
  { name: "Twitter", color: "bg-sky-400 text-white", icon: TwitterIcon, link: "/platform/twitter" },
  { name: "LinkedIn", color: "bg-blue-700 text-white", icon: LinkedinIcon, link: "/platform/linkedin"},
  { name: "YouTube", color: "bg-red-600 text-white", icon: YouTubeIcon, link: "/platform/youtube" },
  { name: "TikTok", color: "bg-black text-white", icon: TikTokIcon, link: "/platform/tiktok" },
];
</script>

<template>
  <div class="max-w-5xl mx-auto mt-6 px-4">
    <AnnouncementsModal />
    <!-- Choose Platform Title -->
   <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-center">
      Choose Platform
    </h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <router-link
        v-for="platform in platforms"
        :key="platform.name"
        :to="platform.link"
        class="flex flex-col items-center justify-center p-6 rounded-xl shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer"
        :class="platform.color"
      >
        <component :is="platform.icon" class="mb-2" />
        <span class="font-semibold text-lg">{{ platform.name }}</span>
      </router-link>
    </div>
  </div>
</template>