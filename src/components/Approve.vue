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

    <div v-if="!data.step2">
        <div>
            Укажите email, на него будет выслана ссылка для восстановления
            <div><input type="text" v-model="data.email"></div>
        </div>
        <div>
            Укажите новый пароль
            <div><input type="text" v-model="data.password"></div>
        </div>
        <div>
            <button @click="recover()">Отправить</button>
        </div>
    </div>

    <div v-if="data.error">
        Сбой подтверждения. 
        Ссылка устарела или недействительна. 
        Попробуйте еще раз или обратитесь к администратору
    </div>

    <div v-if="data.step2">
        Для завершения регистрации зайдите в указанную вами почту, 
        найдите письмо от сайта 152фз.рус и перейдите по ссылке в письме
    </div>
    
</template>