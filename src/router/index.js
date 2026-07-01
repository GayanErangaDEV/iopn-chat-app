import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import LockerView from "../views/LockerView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/locker", name: "locker", component: LockerView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
