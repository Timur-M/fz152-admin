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

    function splitDate(value){
        const text = String(value || '').trim()
        const parts = text.split(/\s+/)
        return { day: parts[0] || text || '—', time: parts[1] || '' }
    }

    function dash(value){
        return value === null || value === undefined || value === '' ? '—' : value
    }

    function money(amount){
        const value = Number(amount)
        if (!Number.isFinite(value)) return dash(amount)
        return new Intl.NumberFormat('ru-RU').format(value)
    }
    
</script>

<template>
    <div class="users-page">
        <h1>Пользователи</h1>

        <div class="users-search">
            <label class="field">
                <span>Поиск по email</span>
                <input type="text" v-model="data.search" placeholder="email" @keyup.enter="getUsers(1)">
            </label>
            <button type="button" @click="getUsers(1)">Найти</button>
        </div>

        <div class="pay-table-wrap users-table-wrap">
            <table class="tbl users-table">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Админ</td>
                        <td>
                            <button type="button" class="sort-btn" @click="setListOrder()">
                                Дата регистрации
                                <span>{{ data.list_order == 'DESC' ? '↓' : '↑' }}</span>
                            </button>
                        </td>
                        <td>Email</td>
                        <td>Телефон</td>
                        <td>Баланс</td>
                        <td></td>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="u in data.users" :key="u.id">
                        <td class="users-table__id">{{ u.id }}</td>
                        <td>
                            <span class="pay-status" :class="u.is_admin == 1 ? 'pay-status--1' : 'pay-status--0'">
                                {{ u.is_admin == 1 ? 'да' : 'нет' }}
                            </span>
                        </td>
                        <td>
                            <div class="users-table__date">
                                <span>{{ splitDate(u.date_add).day }}</span>
                                <span class="users-table__time">{{ splitDate(u.date_add).time }}</span>
                            </div>
                        </td>
                        <td class="users-table__email" :title="u.email">{{ dash(u.email) }}</td>
                        <td class="users-table__phone">{{ dash(u.phone) }}</td>
                        <td class="users-table__balance">{{ money(u.balance) }} ₽</td>
                        <td class="users-table__action">
                            <button type="button" class="btn--danger" @click="delUser(u.id)">Удалить</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="mt-3">
            <Pager :pages="data.total_pages" :page="data.page" :func="getUsers" />
        </div>
    </div>
</template>
