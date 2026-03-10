// router.ts
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import Home from "@/views/Home.vue";
import OrderNow from "@/views/OrderNow.vue";
import Register from "@/views/Register.vue";
import PlatformServices from "@/views/PlatformServices.vue";
import Cart from "@/views/Cart.vue";
import Orders from "@/views/Orders.vue";
import Tickets from "@/views/Tickets.vue"
import TicketDetails from "@/views/TicketDetails.vue"
import AddFunds from "./views/AddFunds.vue";
import RefundLogs from "./views/RefundLogs.vue"
import TermsOfService from "./views/TermsOfService.vue";


const routes = [
  { path: "/", name: "Home", component: Home, meta: { hideGlobalHeader: true } },
  { path: "/ordernow", name: "OrderNow", component: OrderNow, meta: { requiresAuth: true } },
  { path: "/register", name: "Register", component: Register, meta: { hideGlobalHeader: true } },
  {
    path: "/platform/:name",
    name: "PlatformServices",
    component: PlatformServices,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: "/cart",
    name: "Cart",
    component: Cart,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false  } // optional if you have auth middleware
  },
  {
    path: "/orders",
    name: "Orders",
    component: Orders,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: "/tickets",
    name: "Tickets",
    component: Tickets,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: '/tickets/:id',
    name: 'ticketDetails',
    component: TicketDetails,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: "/add-funds",
    name: "AddFunds",
    component: AddFunds,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: "/refunded-transactions",
    name: "RefundedTransactions",
    component: RefundLogs,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: "/terms",
    name: "terms",
    component: TermsOfService,
    meta: { requiresAuth: true, hideNavbar: true, hideGlobalHeader: false }
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: Home,
    meta: { hideGlobalHeader: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});

router.beforeEach(async (to) => {
  const auth = useAuthStore();

  // Only fetch once
  if (auth.user === null) {
    try {
      await auth.fetchUser();
    } catch (e) {
      auth.user = null;
    }
  }

  if (to.meta.requiresAuth && !auth.user) {
    return { name: "Home" };
  }
});

export default router;