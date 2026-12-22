<script setup>
    import { reactive } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { authState } from '../authState'
    
	const router = useRouter()
    const route = useRoute()

    let data = reactive({
        error: false,
        email: null,
        password: null,
        host: import.meta.env.VITE_HOST,
    })

    async function login(){
        let refresh = localStorage.getItem('refresh');
        let url = import.meta.env.VITE_HOST + '/login';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                email: data.email,
                password: data.password,
                refresh: refresh,
                admin: true,
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.error = false
            localStorage.setItem('jwt',result.jwt);
            localStorage.setItem('refresh',result.refresh);
            authState.isAuth = true
            if(route.query && route.query.return){
                router.push(route.query.return)
            } else {
                router.push('/')
            }
        } else {
            data.error = true
        }
    }

</script>

<template>
    <section class="auth">
        <h1 class="auth__title">Вход в админ-панель</h1>
        <p class="auth__lead">Укажите email и пароль учётной записи администратора.</p>

        <div class="card">
            <label class="field">
                <span>Email</span>
                <input type="text" v-model="data.email" placeholder="name@company.ru" autocomplete="username">
            </label>
            <label class="field">
                <span>Пароль</span>
                <input type="password" v-model="data.password" placeholder="пароль" autocomplete="current-password">
            </label>
            <button class="btn btn--block" type="button" @click="login()">Войти</button>
            <p v-if="data.error" class="form-error">Нет доступа. Проверьте логин, пароль и роль учетной записи.</p>
            <p class="auth__links">
                <RouterLink to="/register">Регистрация</RouterLink>
                <RouterLink to="/approve">Забыли пароль?</RouterLink>
            </p>
        </div>
    </section>
</template>