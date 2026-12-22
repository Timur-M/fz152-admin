<script setup>
    import { reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    
	const router = useRouter()
    const route = useRoute()

    let data = reactive({
        step2: false,
        error: false,
        email: null,
        password: null,
        host: import.meta.env.VITE_HOST,
    })

    onMounted(() => {
        approve();
    })

    async function approve(){
        let reg_code = route.params.reg_code
        if(reg_code && reg_code != ''){
            let url = import.meta.env.VITE_HOST + '/approve';
            let response = await fetch(url,{
                method: 'POST',
                headers: new Headers({'content-type': 'application/json'}),
                body: JSON.stringify({
                    reg_code: reg_code,
                })
            });
            let result = await response.json();
            if(result.status == 'ok'){
                localStorage.setItem('jwt',result.jwt);
                localStorage.setItem('refresh',result.refresh);
                router.push('/')
            } else {
                data.error = true
            }
        }
    }

    async function recover(){
        
        let url = import.meta.env.VITE_HOST + '/recover';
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
            data.step2 = true
        } else {
            
        }
        
    }

</script>

<template>
    <section class="auth">
        <h1 class="auth__title">Восстановление доступа</h1>
        <p class="auth__lead">Укажите email и новый пароль. Ссылка для подтверждения придёт на почту.</p>

        <div v-if="!data.step2" class="card">
            <label class="field">
                <span>Email</span>
                <input type="text" v-model="data.email" placeholder="name@company.ru">
            </label>
            <label class="field">
                <span>Новый пароль</span>
                <input type="password" v-model="data.password" placeholder="новый пароль">
            </label>
            <button class="btn btn--block" type="button" @click="recover()">Отправить</button>
            <p v-if="data.error" class="form-error">
                Сбой подтверждения. Ссылка устарела или недействительна.
                Попробуйте еще раз или обратитесь к администратору.
            </p>
            <p class="auth__links">
                <RouterLink to="/login">Вернуться ко входу</RouterLink>
            </p>
        </div>

        <div v-else class="card">
            Для завершения зайдите в указанную почту,
            найдите письмо от сайта 152фз.рус и перейдите по ссылке в письме.
        </div>
    </section>
</template>