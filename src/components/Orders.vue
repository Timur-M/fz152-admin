<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import Pager from './Pager.vue'

    let data = reactive({
        orders: [],
        total_pages: 0,
        page: 1,
    })

    onMounted(() => {
        getOrders();
    })

    async function getOrders(page = 1){
        data.page = page
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_orders';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                page: data.page
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.orders = result.result.result
            data.total_pages = result.result.total_pages
        } else {
            console.log(result.error_text)
        }
    }

    

    
    
</script>

<template>

    <h1>Платежи</h1>
    <table class="tbl">
    <thead>
    <tr>
        <td>id</td>
        <td>Дата создания</td>
        <td>Сумма</td>
        <td>Сумма с баланса</td>
        <td>Пользователь</td>
        <td>Статус</td>
        <td>Автоплатеж</td>
        <td>Кол-во проверок 152-ФЗ</td>
        <td>Кол-во проверок Безопасность</td>
        
        
    </tr>
    </thead>
    <tbody>
    <tr v-for="o in data.orders">
        
        <td>{{ o.id }}</td>
        <td>{{ o.date_create }}</td>
        <td>{{ o.amount }}</td>
        <td>{{ o.from_balance }}</td>
        <td>{{ o.user_email}}</td>
        <td>{{ o.status}}</td>
        <td>{{ o.is_auto_pay}}</td>
        <td>{{ o.qtys && o.qtys['pack_152'] ? o.qtys['pack_152'] : ''}}</td>
        <td>{{ o.qtys && o.qtys['pack_sec'] ? o.qtys['pack_sec'] : ''}}</td>
        
        
        
    </tr>
    </tbody>
    </table>
    
    <div class="mt-3">
        <Pager :pages = "data.total_pages" :page = "data.page" :func="getOrders" />
    </div>
    
</template>