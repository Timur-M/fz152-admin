<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import Pager from './Pager.vue'

    const now = new Date();

    let data = reactive({
        orders: [],
        total_pages: 0,
        page: 1,
        from: '2026-12-01',
        to: now.getFullYear()+'-'+String(now.getMonth() + 1).padStart(2, '0')+'-'+String(now.getDate()).padStart(2, '0'),
        sum_from: 0,
        sum_to: 0,
        date_order: 'DESC',
        sum_order: 'NONE',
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
                page: data.page,
                from: data.from,
                to: data.to,
                sum_from: data.sum_from,
                sum_to: data.sum_to,
                date_order: data.date_order,
                sum_order: data.sum_order,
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

    async function refund(order_id){
        
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/refund_order';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                id:order_id,
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            getOrders()
        } else {
            console.log(result.error_text)
        }
    }
    

    
    
</script>

<template>

    <h1>Платежи</h1>

    <div>
        с даты <input type="date" v-model="data.from">
        по дату <input type="date" v-model="data.to">
        в порядке <select v-model="data.date_order">
            <option value="ASC">Возрастания</option>
            <option value="DESC">Убывания</option>
            <option value="NONE">Без сортировки</option>
        </select>
    </div>
    <div>
        сумма с <input type="number" v-model="data.sum_from">
        по <input type="number" v-model="data.sum_to">
        в порядке <select v-model="data.sum_order">
            <option value="ASC">Возрастания</option>
            <option value="DESC">Убывания</option>
            <option value="NONE">Без сортировки</option>
        </select>
    </div>

    <div><button @click="getOrders()">Найти</button></div>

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
        <td></td>
        
    </tr>
    </thead>
    <tbody>
    <tr v-for="o in data.orders">
        
        <td>{{ o.id }}</td>
        <td>{{ o.date_create }}</td>
        <td>{{ o.amount }}</td>
        <td>{{ o.from_balance }}</td>
        <td>{{ o.user_email}}</td>
        <td>{{ o.status >= 0 ? (o.status > 0 ? 'оплачен' : 'не оплачен') : 'возвращен'}}</td>
        <td>{{ o.is_auto_pay}}</td>
        <td>{{ o.qtys && o.qtys['pack_152'] ? o.qtys['pack_152'] : ''}}</td>
        <td>{{ o.qtys && o.qtys['pack_sec'] ? o.qtys['pack_sec'] : ''}}</td>
        <td><button v-if="o.status >= 0" @click="refund(o.id)">Вернуть</button></td>
        
        
    </tr>
    </tbody>
    </table>
    
    <div class="mt-3">
        <Pager :pages = "data.total_pages" :page = "data.page" :func="getOrders" />
    </div>
    
</template>