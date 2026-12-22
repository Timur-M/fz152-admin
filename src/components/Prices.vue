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

    function typeLabel(type){
        if (type == '152') return '152-ФЗ'
        if (type == 'sec') return 'Безопасность'
        return type
    }
    
</script>

<template>
    <div class="prices-page">
        <h1>Цены и скидки</h1>

        <section class="prices-card">
            <h2>Стоимость проверок</h2>
            <div class="prices-grid">
                <label class="prices-item">
                    <span>1 проверка по 152-ФЗ</span>
                    <div class="prices-item__control">
                        <input type="text" v-model="data.prices['152']">
                        <em>₽</em>
                    </div>
                </label>
                <label class="prices-item">
                    <span>1 проверка по безопасности</span>
                    <div class="prices-item__control">
                        <input type="text" v-model="data.prices['sec']">
                        <em>₽</em>
                    </div>
                </label>
            </div>
        </section>

        <section class="prices-card">
            <h2>Скидки на пакеты</h2>
            <div v-if="data.discounts.length" class="pay-table-wrap">
                <table class="tbl prices-table">
                    <thead>
                        <tr>
                            <td>Тип</td>
                            <td>Количество</td>
                            <td>Скидка</td>
                            <td></td>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="d,i in data.discounts" :key="d.id || i">
                            <td>{{ typeLabel(d.d_type) }}</td>
                            <td>
                                <div class="prices-item__control">
                                    <input type="text" v-model="data.discounts[i].qty">
                                    <em>шт.</em>
                                </div>
                            </td>
                            <td>
                                <div class="prices-item__control">
                                    <input type="text" v-model="data.discounts[i].percent">
                                    <em>%</em>
                                </div>
                            </td>
                            <td class="prices-table__action">
                                <button type="button" class="btn--danger" @click="delDiscount(d.id)">Удалить</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p v-else class="pay-empty">Скидок пока нет.</p>

            <div class="discount-add">
                <label class="field">
                    <span>Тип</span>
                    <select v-model="data.newRowType">
                        <option value="152">152-ФЗ</option>
                        <option value="sec">Безопасность</option>
                    </select>
                </label>
                <label class="field">
                    <span>Количество</span>
                    <input type="text" v-model="data.newRowQty">
                </label>
                <label class="field">
                    <span>Скидка, %</span>
                    <input type="text" v-model="data.newRowPercent">
                </label>
                <button type="button" @click="addRow()">Добавить</button>
            </div>
        </section>

        <div class="settings__actions">
            <button type="button" @click="updPrices()">Сохранить</button>
        </div>
    </div>
</template>
