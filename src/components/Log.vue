<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import Pager from './Pager.vue'

    let data = reactive({
        log: [],
        total_pages: 0,
        page: 1,
        search: '',
    })

    onMounted(() => {
        getLog();
    })

    async function getLog(page = 1){
        data.page = page
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_log';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                page: data.page,
                search: data.search,
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.log = result.log.log
            data.total_pages = result.log.total_pages
            
        } else {
            console.log(result.error_text)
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

</script>

<template>
    <div class="log-page">
        <h1>Лог</h1>

        <div class="log-search">
            <label class="field">
                <span>Поиск по URL, email</span>
                <input type="text" v-model="data.search" placeholder="url или email" @keyup.enter="getLog(1)">
            </label>
            <button type="button" @click="getLog(1)">Найти</button>
        </div>

        <div class="pay-table-wrap log-table-wrap">
            <table class="tbl log-table">
                <thead>
                    <tr>
                        <td>Дата</td>
                        <td>Тип</td>
                        <td>Место</td>
                        <td>Пользователь</td>
                        <td>Сайт</td>
                        <td>Заказ</td>
                        <td>Текст</td>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(l, idx) in data.log" :key="idx">
                        <td>
                            <div class="log-table__date">
                                <span>{{ splitDate(l.date_time).day }}</span>
                                <span class="log-table__time">{{ splitDate(l.date_time).time }}</span>
                            </div>
                        </td>
                        <td><span class="log-type">{{ dash(l.type) }}</span></td>
                        <td class="log-table__muted">{{ dash(l.place) }}</td>
                        <td class="log-table__id">{{ dash(l.user_id) }}</td>
                        <td class="log-table__id">{{ dash(l.site_id) }}</td>
                        <td class="log-table__id">{{ dash(l.order_id) }}</td>
                        <td class="log_content">{{ dash(l.content) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="mt-3">
            <Pager :pages="data.total_pages" :page="data.page" :func="getLog" />
        </div>
    </div>
</template>
