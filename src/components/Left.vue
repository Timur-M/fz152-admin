<script setup>
    import { useRouter } from 'vue-router'
    
	const router = useRouter()

    function exit(){
        localStorage.removeItem('jwt')
        localStorage.removeItem('refresh')
        router.push('/login')
    }
</script>

<template>
    <div>
        <RouterLink to="/">Главная</RouterLink>
    </div>
    
    <div>
        <RouterLink to="/sites">Сайты</RouterLink>
    </div>
    
    <div>
        <RouterLink to="/users">Пользователи</RouterLink>
    </div>

    <div>
        <RouterLink to="/orders">Платежи</RouterLink>
    </div>

    <div>
        <RouterLink to="/prices">Цены и скидки</RouterLink>
    </div>

    <div>
        <RouterLink to="/log">Лог</RouterLink>
    </div>

    <div>
        <button @click="exit()">Выход</button>
    </div>
</template>