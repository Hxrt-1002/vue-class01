<template>
    <div><h1>Product Page</h1></div>
    <div v-if="loading">Loading..</div>
    <div v-if="error">{{ error }}</div>

    <ul v-if="!loading && !error">
        <li v-for="product in products" :key="product.productId">
            <p>{{ product.productName }}</p>
            <p>{{ product.price }}</p>
            <p>Status : {{ product.isActive ? 'Active' : 'Inactive' }}</p>
        </li>
    </ul>
    
</template>

<script setup>
import { useProductStore  } from '@/stores/ProductStore';
import { computed, onMounted } from 'vue';

const productStore = useProductStore()
const { loading, error } = productStore

const products = computed(() => {
    let products = productStore.products
    return products
})

onMounted(() => {
    productStore.fetchProducts()
})
</script>