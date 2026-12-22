<script setup>
    import { reactive } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    
	const router = useRouter()
    const route = useRoute()

    let data = reactive({
        host: import.meta.env.VITE_HOST,
    })

    

</script>

<template>
    <h1>Обзор</h1>
    <div class="admin-overview">
        <p>Админ-панель 152-ФЗ.РУС. Выберите раздел в меню слева: сайты, пользователи, платежи, цены или лог.</p>
        <RouterLink class="btn" to="/sites">Открыть сайты</RouterLink>
    </div>
</template>
