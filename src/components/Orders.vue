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
        refundAsk: false,
        refundOrder: null,
        refunding: false,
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

    function askRefund(order){
        if (Number(order.status) <= 0) return
        data.refundOrder = order
        data.refundAsk = true
    }

    function cancelRefund(){
        if (data.refunding) return
        data.refundAsk = false
        data.refundOrder = null
    }

    async function refund(){
        if (!data.refundOrder || data.refunding) return
        const order_id = data.refundOrder.id
        data.refunding = true
        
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
        data.refunding = false
        if(result.status == 'ok'){
            const order = data.orders.find((o) => o.id == order_id)
            if (order) order.status = -1
            data.refundAsk = false
            data.refundOrder = null
        } else {
            console.log(result.error_text)
        }
    }

    function money(amount){
        const value = Number(amount)
        if (!Number.isFinite(value)) return '0'
        return new Intl.NumberFormat('ru-RU').format(value)
    }

    function statusText(status){
        const value = Number(status)
        if (value > 0) return 'оплачен'
        if (value === 0) return 'не оплачен'
        return 'возвращен'
    }

    function statusClass(status){
        const value = Number(status)
        if (value > 0) return 'pay-status--1'
        if (value === 0) return 'pay-status--0'
        return 'pay-status--refund'
    }

    function packQty(order, key){
        return order.qtys && order.qtys[key] ? order.qtys[key] : '—'
    }

    function splitDate(value){
        const text = String(value || '').trim()
        const parts = text.split(/\s+/)
        return { day: parts[0] || text, time: parts[1] || '' }
    }

</script>

<template>
    <div class="orders-page">
        <h1>Платежи</h1>

        <div class="orders-filters">
            <label class="field">
                <span>С даты</span>
                <input type="date" v-model="data.from">
            </label>
            <label class="field">
                <span>По дату</span>
                <input type="date" v-model="data.to">
            </label>
            <label class="field">
                <span>Порядок по дате</span>
                <select v-model="data.date_order">
                    <option value="ASC">Возрастания</option>
                    <option value="DESC">Убывания</option>
                    <option value="NONE">Без сортировки</option>
                </select>
            </label>
            <label class="field">
                <span>Сумма с</span>
                <input type="number" v-model="data.sum_from">
            </label>
            <label class="field">
                <span>Сумма по</span>
                <input type="number" v-model="data.sum_to">
            </label>
            <label class="field">
                <span>Порядок по сумме</span>
                <select v-model="data.sum_order">
                    <option value="ASC">Возрастания</option>
                    <option value="DESC">Убывания</option>
                    <option value="NONE">Без сортировки</option>
                </select>
            </label>
            <button type="button" @click="getOrders()">Найти</button>
        </div>

        <div class="pay-table-wrap orders-table-wrap">
            <table class="tbl orders-table">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Дата</td>
                        <td>Сумма</td>
                        <td>С баланса</td>
                        <td>Пользователь</td>
                        <td>Статус</td>
                        <td>Авто</td>
                        <td>Пакеты</td>
                        <td></td>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="o in data.orders" :key="o.id">
                        <td class="orders-table__id">{{ o.id }}</td>
                        <td>
                            <div class="orders-table__date">
                                <span>{{ splitDate(o.date_create).day }}</span>
                                <span class="orders-table__time">{{ splitDate(o.date_create).time }}</span>
                            </div>
                        </td>
                        <td class="pay-table__amount">{{ money(o.amount) }} ₽</td>
                        <td class="orders-table__num">{{ money(o.from_balance) }} ₽</td>
                        <td class="orders-table__email" :title="o.user_email">{{ o.user_email }}</td>
                        <td>
                            <span class="pay-status" :class="statusClass(o.status)">{{ statusText(o.status) }}</span>
                        </td>
                        <td class="orders-table__num">{{ Number(o.is_auto_pay) ? 'да' : 'нет' }}</td>
                        <td>
                            <div class="orders-table__packs">
                                <span>152: <b class="qty-num">{{ packQty(o, 'pack_152') }}</b></span>
                                <span>без: <b class="qty-num">{{ packQty(o, 'pack_sec') }}</b></span>
                            </div>
                        </td>
                        <td class="orders-table__action">
                            <button v-if="Number(o.status) > 0" type="button" class="btn btn--ghost btn--sm" @click="askRefund(o)">Вернуть</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="mt-3">
            <Pager :pages="data.total_pages" :page="data.page" :func="getOrders" />
        </div>

        <div v-if="data.refundAsk && data.refundOrder" class="exit-modal" role="dialog" aria-modal="true" @click.self="cancelRefund">
            <div class="exit-modal__card refund-modal">
                <p>Вернуть платёж №{{ data.refundOrder.id }}?</p>
                <div class="refund-modal__meta">
                    <span>{{ money(data.refundOrder.amount) }} ₽</span>
                    <span>{{ data.refundOrder.user_email }}</span>
                </div>
                <div class="exit-modal__actions">
                    <button type="button" class="btn btn--ghost" :disabled="data.refunding" @click="cancelRefund">Отмена</button>
                    <button type="button" class="exit-modal__yes" :disabled="data.refunding" @click="refund">Вернуть</button>
                </div>
            </div>
        </div>
    </div>
</template>
