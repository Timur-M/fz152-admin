<script setup>
    import { reactive } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    
	const router = useRouter()
    const route = useRoute()

    let data = reactive({
        warning: false,
        error: false,
        email: null,
        password: null,
        password2: null,
        step2: false,
        host: import.meta.env.VITE_HOST,
    })

    async function register(){
        if(data.password === data.password2){
            data.warning = false
            let url = import.meta.env.VITE_HOST + '/register';
            let response = await fetch(url,{
                method: 'POST',
                headers: new Headers({'content-type': 'application/json'}),
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                })
            });
            let result = await response.json();
            if(result.status == 'ok'){
                data.error = false
                data.step2 = true
            } else {
                data.error = true
            }
        } else {
            data.warning = true
        }
    }

</script>

<template>
    <section class="auth">
        <h1 class="auth__title">Регистрация</h1>
        <p class="auth__lead">Кабинет создаётся по email. Пароль задаёте вы.</p>

        <div v-if="!data.step2" class="card">
            <label class="field">
                <span>Email</span>
                <input type="text" v-model="data.email" placeholder="name@company.ru" autocomplete="username">
            </label>
            <label class="field">
                <span>Пароль</span>
                <input type="password" v-model="data.password" placeholder="пароль" autocomplete="new-password">
            </label>
            <label class="field">
                <span>Повторите пароль</span>
                <input type="password" v-model="data.password2" placeholder="повторите пароль" autocomplete="new-password">
            </label>
            <button class="btn btn--block" type="button" @click="register()">Зарегистрироваться</button>
            <p v-if="data.warning" class="form-error">Пароли не совпадают</p>
            <p v-if="data.error" class="form-error">Внутренняя ошибка сервера. Попробуйте еще раз.</p>
            <p class="auth__links">
                <RouterLink to="/login">Уже есть кабинет? Войти</RouterLink>
            </p>
        </div>

        <div v-else class="card">
            Для завершения регистрации зайдите в указанную вами почту,
            найдите письмо от сайта 152фз.рус и перейдите по ссылке в письме.
        </div>
    </section>
</template>