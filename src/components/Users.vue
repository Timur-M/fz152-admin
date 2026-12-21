<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import Pager from './Pager.vue'

    let data = reactive({
        users: [],
        total_pages: 0,
        page: 1,
        search: '',
        list_order: 'DESC',
        list_order_icon: 'v',
    })

    onMounted(() => {
        getUsers();
    })

    async function getUsers(page = 1){
        data.page = page
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_users';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                page: data.page,
                search: data.search,
                list_order: data.list_order,
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.users = result.result.result
            data.total_pages = result.result.total_pages
        } else {
            console.log(result.error_text)
        }
    }

    function setListOrder(){
        if(data.list_order == 'DESC'){
            data.list_order = 'ASC'
            data.list_order_icon = '^'
        } else {
            data.list_order = 'DESC'
            data.list_order_icon = 'v'
        }
        getUsers(1)
    }

    async function delUser(id){
        if(confirm('Вы уверены?')){
            let url = import.meta.env.VITE_HOST + '/admin_api/v1/del_user';
            let response = await fetch(url,{
                method: 'POST',
                headers: new Headers({'content-type': 'application/json'}),
                body: JSON.stringify({
                    jwt: localStorage.getItem('jwt'),
                    id: id,
                })
            });
            let result = await response.json();
            if(result.status == 'ok'){
                getUsers()
            } else {
                console.log(result.error_text)
            }
        }
    }
    
</script>

<template>

    <h1>Пользователи</h1>

    <div>
        <input type="text" v-model="data.search"><button @click="getUsers(1)">></button> поиск по email
    </div>

    <table class="tbl">
    <thead>
    <tr>
        <td>#ID</td>
        <td>Админ</td>
        <td>Дата регистрации <button @click="setListOrder()">{{ data.list_order_icon }}</button></td>
        <td>e-mail</td>
        <td>телефон</td>
        <td>Баланс</td>
        <td></td>
        
    </tr>
    </thead>
    <tbody>
    <tr v-for="u in data.users">
        
        <td>{{ u.id }}</td>
        <td>{{ u.is_admin }}</td>
        <td>{{ u.date_add }}</td>
        <td>{{ u.email }}</td>
        <td>{{ u.phone }}</td>
        <td>{{ u.balance }}</td>
        <td><button @click="delUser(u.id)">Удалить</button></td>
        
        
    </tr>
    </tbody>
    </table>
    
    <div class="mt-3">
        <Pager :pages = "data.total_pages" :page = "data.page" :func="getUsers" />
    </div>

    
</template>