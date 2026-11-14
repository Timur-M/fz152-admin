<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'

    let data = reactive({
        users: [],
    })

    onMounted(() => {
        getUsers();
    })

    async function getUsers(){
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_users';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.users = result.users
        } else {
            console.log(result.error_text)
        }
    }

    

    
    
</script>

<template>

    <h1>Пользователи</h1>
    <table class="tbl">
    <tr>
        <td>Админ</td>
        <td>Дата регистрации</td>
        <td>e-mail</td>
        <td>Баланс</td>
        
        
    </tr>
    <tr v-for="u in data.users">
        
        <td>{{ u.is_admin }}</td>
        <td>{{ u.date_add }}</td>
        <td>{{ u.email }}</td>
        <td>{{ u.balance }}</td>
        
        
        
    </tr>
    </table>
    

    
</template>