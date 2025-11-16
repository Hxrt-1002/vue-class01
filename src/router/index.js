import { createRouter, createWebHistory } from "vue-router"
import ProductView from "@/views/ProductView.vue"
import HomeView from "@/views/HomeView.vue"

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/product',
        name: 'product',
        component: ProductView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router