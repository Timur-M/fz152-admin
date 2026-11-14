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

    <div v-if="!data.step2">
        <div>
            <input type="text" v-model="data.email" placeholder="email">
            <input type="password" v-model="data.password" placeholder="пароль">
            <input type="password" v-model="data.password2" placeholder="повторите пароль">
            <button type="button" @click="register()">Зарегистрироваться</button>
        </div>

        <div>
            Или выполните <RouterLink to="/login">Вход</RouterLink>
        </div>
    </div>

    <div v-if="data.step2">
        Для завершения регистрации зайдите в указанную вами почту, 
        найдите письмо от сайта 152фз.рус и перейдите по ссылке в письме
    </div>

    <div v-if="data.warning">
        Пароли не совпадают
    </div>

    <div v-if="data.error">
        Внутренняя ошибка сервера. Попробуйте еще раз.
    </div>
    
</template>