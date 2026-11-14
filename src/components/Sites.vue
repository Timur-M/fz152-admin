<script setup>

    import { ref, reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'

    let data = reactive({
        sites: [],
    })

    onMounted(() => {
        getSites();
    })

    async function getSites(){
        let url = import.meta.env.VITE_HOST + '/admin_api/v1/get_sites';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                jwt: localStorage.getItem('jwt'),
            })
        });
        let result = await response.json();
        if(result.status == 'ok'){
            data.sites = result.sites
        } else {
            console.log(result.error_text)
        }
    }

    

    
    
</script>

<template>

    <h1>Cайты</h1>
    <table class="tbl">
    <tr>
        <td>URL</td>
        <td>Пользователь</td>
        <td>152-ФЗ</td>
        <td>Безопасность</td>
        
    </tr>
    <tr v-for="s in data.sites">
        
        <td>{{ s.url }}</td>
        <td>{{ s.user_email }}</td>
        <td>{{ s.last_152_check }}</td>
        <td>{{ s.last_sec_check }}</td>
        
        
    </tr>
    </table>
    

    
</template>