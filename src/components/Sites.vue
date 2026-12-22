<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { readableUrl } from '../readableUrl'
    import { useRoute, useRouter } from 'vue-router'
    import Pager from './Pager.vue'

    let data = reactive({
        sites: [],
        total_pages: 0,
        page: 1,
        search: '',
    })

    onMounted(() => {
        getSites();
    })

    async function getSites(page = 1){
        data.page = page
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_sites';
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
            data.sites = result.result.result
            data.total_pages = result.result.total_pages
            
        } else {
            console.log(result.error_text)
        }
    }

    async function delSite(id){
        if(confirm('Вы уверены?')){
            let url = import.meta.env.VITE_HOST + '/admin_api/v1/del_site';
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
                getSites()
            } else {
                console.log(result.error_text)
            }
        }
    }

    
    
</script>

<template>

    <h1>Сайты</h1>

    <div class="admin-search">
        <label class="field">
            <span>Поиск по URL, email</span>
            <input type="text" v-model="data.search" placeholder="url или email">
        </label>
        <button type="button" @click="getSites(1)">Найти</button>
    </div>

    <div class="pay-table-wrap">
        <table class="tbl pay-table">
        <thead>
            <tr>
                <td>URL</td>
                <td>Пользователь</td>
                <td>152-ФЗ</td>
                <td>Безопасность</td>
                <td></td>
            </tr>
        </thead>
        <tbody>
            <tr v-for="s in data.sites" :key="s.id">
                <td><RouterLink :to="'/results/'+s.id">{{ readableUrl(s.url) }}</RouterLink></td>
                <td>{{ s.user_email }}</td>
                <td>{{ s.last_checks && s.last_checks['152'] ? s.last_checks['152'] : '' }}</td>
                <td>{{ s.last_checks && s.last_checks['sec'] ? s.last_checks['sec'] : '' }}</td>
                <td><button type="button" class="btn--danger" @click="delSite(s.id)">Удалить</button></td>
            </tr>
        </tbody>
        </table>
    </div>

    <div class="mt-3">
        <Pager :pages = "data.total_pages" :page = "data.page" :func="getSites" />
    </div>
    
</template>