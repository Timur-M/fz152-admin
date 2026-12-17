<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import Pager from './Pager.vue'

    const route = useRoute()

    let data = reactive({
        orders: [],
        total_pages: 0,
        page: 1,
        results: [],
        site: {},
    })

    onMounted(() => {
        getSite().then(() => {getResults()});
    })

    async function getSite(){
        let site_id = route.params.site_id
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_site';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                id: site_id,
            })
        });
        let result = await response.json()
        data.site = result.site
    }

    async function getResults(){
        let site_id = route.params.site_id
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_results';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
                id: site_id,
            })
        });
        let result = await response.json()
        data.results = result.results
    }

    

    
    
</script>

<template>

    <h1>Результаты {{ data.site.url }}</h1>
    <table class="tbl">
    <thead>
    <tr>
        
        <td>Дата</td>
        <td>Сумма</td>
        <td></td>
        
        
        
        
    </tr>
    </thead>
    <tbody>
    <tr v-for="r in data.results">
        
        <td>{{ r.date_time }}</td>
        <td>{{ r.amount }}</td>
        <td><RouterLink :to="'/checklist/'+r.recom_url_token">Результат проверки по {{ r.check_type == '152' ? '152-ФЗ' : 'Безопасности' }}</RouterLink></td>
        

    </tr>
    </tbody>
    </table>
    
    <!-- <div class="mt-3">
        <Pager :pages = "data.total_pages" :page = "data.page" :func="getOrders" />
    </div> -->
    

    

</template>