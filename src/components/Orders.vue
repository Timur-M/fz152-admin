<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'

    let data = reactive({
        orders: [],
    })

    onMounted(() => {
        getOrders();
    })

    async function getOrders(){
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_orders';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.orders = result.orders
        } else {
            console.log(result.error_text)
        }
    }

    

    
    
</script>

<template>

    <h1>Платежи</h1>
    <table class="tbl">
    <tr>
        <td>id</td>
        <td>Дата создания</td>
        <td>Сумма</td>
        <td>Пользователь</td>
        <td>Статус</td>
        <td>Автоплатеж</td>
        <td>Кол-во проверок 152-ФЗ</td>
        <td>Кол-во проверок Безопасность</td>
        
        
    </tr>
    <tr v-for="o in data.orders">
        
        <td>{{ o.id }}</td>
        <td>{{ o.date_time }}</td>
        <td>{{ o.amount }}</td>
        <td>{{ o.user_email}}</td>
        <td>{{ o.status}}</td>
        <td>{{ o.is_auto_pay}}</td>
        <td>{{ o.pack_152}}</td>
        <td>{{ o.pack_sec}}</td>
        
        
        
    </tr>
    </table>
    

    
</template>