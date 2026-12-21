<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'

    let data = reactive({
        prices: [],
        discounts: [],
        newRowType: '152',
        newRowQty: 0,
        newRowPercent: 0,
    })

    onMounted(() => {
        getPrices();
    })

    async function getPrices(){
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_prices_and_discounts';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.prices = result.prices
            data.discounts = result.discounts
        } else {
            console.log(result.error_text)
        }
    }

    async function updPrices(){
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/update_prices_and_discounts';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                prices: data.prices,
                discounts: data.discounts,
            })
        });
        let result = await response.json()
        if(result.status == 'ok'){
            getPrices()
        } else {
            console.log(result.error_text)
        }
    }
    
    function addRow(){
        data.discounts.push(
            {
                id: 0,
                d_type:data.newRowType,
                qty: data.newRowQty,
                percent: data.newRowPercent,
            }
        )
        data.newRowType = '';
        data.newRowQty = 0;
        data.newRowPercent = 0;
        updPrices();
    }
    
    async function delDiscount(id){
        if(confirm('Вы уверены?')){
            let url = import.meta.env.VITE_HOST + '/admin_api/v1/del_discount';
            let response = await fetch(url,{
                method: 'POST',
                headers: new Headers({'content-type': 'application/json'}),
                body: JSON.stringify({
                    jwt: localStorage.getItem('jwt'),
                    id: id,
                })
            });
            let result = await response.json()
            if(result.status == 'ok'){
                getPrices()
            } else {
                console.log(result.error_text)
            }
        }
    }
    
    
</script>

<template>

    <h1>Цены и скидки</h1>
    
    <div>
        <div>
            1 проверка по 152-ФЗ <input type="text" v-model="data.prices['152']"> ₽
        </div>
        <div>
            1 проверка по безопасности <input type="text" v-model="data.prices['sec']"> ₽
        </div>
    </div>

    <div>
        <div v-for="d,i in data.discounts">
            <span>{{ d.d_type }}</span>
            кол-во: <input type="text" v-model="data.discounts[i].qty"> шт.
            скидка: <input type="text" v-model="data.discounts[i].percent"> %
            <button @click="delDiscount(d.id)">Удалить</button>
        </div>
        <div>
            <select v-model="data.newRowType">
                <option value="152">152</option>
                <option value="sec">sec</option>
            </select>
            <input type="text" v-model="data.newRowQty"> шт., 
            <input type="text" v-model="data.newRowPercent"> %
            <button @click="addRow()">Добавить</button>
        </div>
    </div>

    <div><button @click="updPrices()">Сохранить</button></div>
    

    
</template>