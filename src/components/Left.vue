<script setup>
    import { reactive } from 'vue'
    import { useRouter } from 'vue-router'
    import { authState } from '../authState'
    
	const router = useRouter()

    let data = reactive({
        exitAsk: false,
    })

    function askExit(){
        data.exitAsk = true
    }

    function cancelExit(){
        data.exitAsk = false
    }

    function exit(){
        data.exitAsk = false
        localStorage.removeItem('jwt')
        localStorage.removeItem('refresh')
        authState.isAuth = false
        router.push('/login')
    }
</script>

<template>
    <div class="side-user">
        <div class="side-user__name">Администратор</div>
        <div class="side-user__email">панель управления</div>
    </div>

    <nav>
        <RouterLink to="/" exact-active-class="is-active">Главная</RouterLink>
        <RouterLink to="/sites">Сайты</RouterLink>
        <RouterLink to="/users">Пользователи</RouterLink>
        <RouterLink to="/orders">Платежи</RouterLink>
        <RouterLink to="/prices">Цены и скидки</RouterLink>
        <RouterLink to="/log">Лог</RouterLink>
    </nav>

    <button class="exit" type="button" @click="askExit">Выход</button>

    <div v-if="data.exitAsk" class="exit-modal" role="dialog" aria-modal="true">
        <div class="exit-modal__card">
            <p>Выйти из админ-панели?</p>
            <div class="exit-modal__actions">
                <button type="button" class="btn btn--ghost" @click="cancelExit">Отмена</button>
                <button type="button" class="exit-modal__yes" @click="exit">Выйти</button>
            </div>
        </div>
    </div>
</template>
