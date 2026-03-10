<script lang="ts" setup>
import { ref } from "vue";
import { useColorMode } from "@vueuse/core";
import { useRouter, useRoute } from "vue-router";
import axiosClient from "@/axios";
import { useAuthStore } from "@/stores/auth";
import { storeToRefs } from "pinia";
import { onMounted } from "vue";
import { computed } from "vue";


const auth = useAuthStore();
const { user } = storeToRefs(auth); // ✅ now reactive
const router = useRouter();
onMounted(() => {
  auth.fetchUser(); // populate user when Navbar mounts
});

const route = useRoute(); // ✅ useRoute gives you path, params, etc.

const isLoading = ref(false)
const generalError = ref("")

const loginData = ref({
  email: "",
  password: "",
})

const submitLogin = async () => {
  generalError.value = "";
  isLoading.value = true;

  try {
    await axiosClient.get("/sanctum/csrf-cookie");
    await axiosClient.post("/client/login", loginData.value);

    await auth.fetchUser(); // fetch logged-in user

    isLoginOpen.value = false;

    // Redirect after login
    router.push("/ordernow");
  } catch (error: any) {
    generalError.value = error.response?.data?.message || "Login failed.";
  } finally {
    isLoading.value = false;
  }
};
const logout = async () => {
  await auth.logout(); // clears store and logs out server-side
  router.push("/");    // redirect to home
};
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,   // ✅ ADD THIS
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { ChevronsDown, Menu, LogIn, Store } from "lucide-vue-next";
import { ChevronsUp } from "lucide-vue-next";
import ToggleTheme from "./ToggleTheme.vue";


const mode = useColorMode();

// Login sheet state
const isLoginOpen = ref(false);

// Mobile menu state
const isOpen = ref(false);

interface RouteProps {
  path: string;
  hash?: string; // optional
  label: string;
}

interface FeatureProps {
  title: string;
  description: string;
}

const routeList = computed<RouteProps[]>(() => {
  const baseRoutes: RouteProps[] = [
    { path: "/", hash: "#Home", label: "Home" },
    { path: "/", hash: "#HowItWorks", label: "How it works" },
    { path: "/", hash: "#aboutus", label: "About Us" },
    { path: "/", hash: "#api", label: "API" },
    { path: "/", hash: "#faq", label: "FAQ" },
    { path: "/", hash: "#testimonials", label: "Testimonials" },
  ];

  if (user.value) {
    baseRoutes.push({
      path: "/ordernow",
      label: "OrderNow",
    });
  }

  return baseRoutes;
});

const showNavbar = computed(() => {
  const hiddenPages = ["OrderNow", "PlatformServices"];
  return !hiddenPages.includes(route.name);
});

</script>

<template>
    <header v-if="showNavbar"
      :class="{
        'shadow-light': mode === 'light',
        'shadow-dark': mode === 'dark',
        'w-[90%] md:w-[70%] lg:w-[75%] lg:max-w-screen-xl top-5 mx-auto sticky border z-40 rounded-2xl flex justify-between items-center p-2 bg-card shadow-md': true,
      }"
    >
      <!-- Navbar content -->
    <!-- Logo -->
    <a href="/" class="font-bold text-lg flex items-center">
      <ChevronsUp class="bg-gradient-to-tr from-primary via-primary/70 to-primary rounded-lg w-9 h-9 mr-2 border text-white" />
      SMMBOOSTINGPH
    </a>

    <!-- Mobile Menu -->
    <div class="flex items-center lg:hidden">
      <Sheet v-model:open="isOpen">
        <SheetTrigger as-child>
          <Menu class="cursor-pointer" />
        </SheetTrigger>

        <SheetContent side="left" class="flex flex-col justify-between rounded-tr-2xl rounded-br-2xl bg-card">
          <div>
            <SheetHeader class="mb-4 ml-4">
              <SheetTitle class="flex items-center">
                <a href="/" class="flex items-center">
                  <ChevronsDown class="bg-gradient-to-tr from-primary/70 via-primary to-primary/70 rounded-lg size-9 mr-2 border text-white" />
                  SMMBOOSTINGPH
                </a>
              </SheetTitle>
            </SheetHeader>

            <div class="flex flex-col gap-2">
              <!-- Menu Links -->
              <Button
                v-for="route in routeList"
                :key="route.label"
                as-child
                variant="ghost"
              >
                <RouterLink
                  :to="{
                    path: route.path,
                    hash: route.hash
                  }"
                  :class="[
                    'px-4 py-2 text-m rounded-md transition',
                    route.label === 'OrderNow'
                      ? 'bg-primary text-white hover:bg-primary/90'
                      : 'hover:bg-muted'
                  ]"
                >
                  {{ route.label }}
                </RouterLink>
              </Button>

              <!-- Mobile Login / Logout -->
                <!-- CENTER LOGIN / LOGOUT -->
                <div class="flex-1 flex items-center justify-center">
                  <div v-if="!user">
                    <Button size="sm" variant="ghost" @click="isLoginOpen = true">
                      Login
                    </Button>
                  </div>

                  <div v-else>
                    <Button size="sm" variant="ghost" @click="logout">
                      Logout
                    </Button>
                  </div>
                </div>
            </div>
          </div>

          <SheetFooter class="flex-col sm:flex-col justify-start items-start">
            <Separator class="mb-2" />
            <ToggleTheme />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>

    <!-- Desktop Navigation Menu -->
    <NavigationMenu class="hidden lg:block">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuContent>
            <div class="grid w-[600px] grid-cols-2 gap-5 p-4">
              <img src="https://www.radix-vue.com/logo.svg" alt="Beach" class="h-full w-full rounded-md object-cover" />
              <ul class="flex flex-col gap-2">
                <li v-for="{ title, description } in featureList" :key="title" class="rounded-md p-3 text-sm hover:bg-muted">
                  <p class="mb-1 font-semibold leading-none text-foreground">{{ title }}</p>
                  <p class="line-clamp-2 text-muted-foreground">{{ description }}</p>
                </li>
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem
          v-for="route in routeList"
          :key="route.label"
        >
          <NavigationMenuLink asChild>
            <RouterLink
              :to="{
                path: route.path,
                hash: route.hash
              }"
              :class="[
                'px-4 py-2 text-m rounded-md transition',
                route.label === 'OrderNow'
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'hover:bg-muted'
              ]"
            >
              {{ route.label }}
            </RouterLink>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>

    <!-- Desktop Buttons -->
    <div class="hidden lg:flex items-center gap-2">
      <ToggleTheme />

      <!-- Desktop Login / Logout -->
      <div v-if="!user" class="flex items-center gap-3">
        <Button size="sm" variant="ghost" @click="isLoginOpen = true">
          Login
        </Button>

        <RouterLink
          to="/register"
          class="text-primary underline text-sm"
        >
          Register
        </RouterLink>
      </div>
      <div v-else>
        <Button size="sm" variant="destructive" @click="logout">Logout</Button>
      </div>


      <!-- Become a Reseller -->
      <Button size="sm" variant="default" class="flex items-center gap-2">
        <a href="/seller" class="flex items-center gap-2">
          <Store class="w-4 h-4" />
          Become a Reseller
        </a>
      </Button>
    </div>

    <!-- Login Form Sheet (shared for Desktop & Mobile) -->
    <Sheet v-model:open="isLoginOpen">
      <SheetContent side="right" class="max-w-md p-6">
        <SheetHeader>
          <SheetTitle>Login</SheetTitle>
        </SheetHeader>

        <form @submit.prevent="submitLogin" class="flex flex-col gap-4 mt-4">
            <p v-if="generalError" class="text-red-500 text-sm">
              {{ generalError }}
            </p>
            <input
              v-model="loginData.email"
              type="email"
              placeholder="Email"
              class="w-full p-2 rounded-md border
                    bg-white text-gray-900
                    dark:bg-gray-800 dark:text-white
                    dark:border-gray-600"
              required
            />

            <input
              v-model="loginData.password"
              type="password"
              placeholder="Password"
              class="w-full p-2 rounded-md border
                    bg-white text-gray-900
                    dark:bg-gray-800 dark:text-white
                    dark:border-gray-600"
              required
            />

            <Button
              type="submit"
              variant="default"
              class="w-full"
              :disabled="isLoading"
            >
              {{ isLoading ? "Logging in..." : "Login" }}
            </Button>
          </form>

        <SheetFooter>
          <p class="text-sm text-muted-foreground">
            Don't have an account?
            <a href="/register" class="text-primary underline">Register</a>
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  </header>
</template>

<style scoped>
.shadow-light {
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.085);
}

.shadow-dark {
  box-shadow: inset 0 0 5px rgba(255, 255, 255, 0.141);
}
</style>