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

    

    
    
</script>

<template>

    <h1>Лог</h1>

    <div>
        <input type="text" v-model="data.search"><button @click="getSites(1)">></button> поиск по URL, email
    </div>
    <table class="tbl">
    <thead>
        <tr>
            <td>Дата и время</td>
            <td>Тип</td>
            <td>Место</td>
            <td>Пользователь</td>
            <td>Сайт</td>
            <td>Заказ</td>
            <td>Текст</td>
        </tr>
        </thead>
        <tbody>
        
        <tr v-for="l in data.log">
            
            <td>{{ l.date_time }}</td>
            <td>{{ l.type }}</td>
            <td>{{ l.place }}</td>
            <td>{{ l.user_id }}</td>
            <td>{{ l.site_id }}</td>
            <td>{{ l.order_id }}</td>
            <td class="log_content">{{ l.content }}</td>
            
            
        </tr>
        </tbody>
    </table>

    <div class="mt-3">
        <Pager :pages = "data.total_pages" :page = "data.page" :func="getLog" />
    </div>
    

    
</template>