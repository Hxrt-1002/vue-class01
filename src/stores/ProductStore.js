import { defineStore } from "pinia"
import { ref } from 'vue'
import axios from 'axios'

export const useProductStore = defineStore('product', () => {
    const products = ref([])
    const loading = ref([false])
    const error = ref([null])
    
    const API_BASE_URL = "http://localhost:4000/products"

    const fetchProducts = async () => {
        loading.value = true
        error.value = null

        try {
            const response = await axios.get(API_BASE_URL)
            products.value = response.data.products || "No Product"
        } catch (err) {
            error.value = err.response?.error?.message || "Error loading"
        } finally { 
            loading.value = false
        }
    }

    return {
        products,
        loading,
        error,
        fetchProducts
    }
})