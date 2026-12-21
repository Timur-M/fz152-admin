<script setup>
    import { reactive, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'

    const route = useRoute()

    let data = reactive({
        result: { ai: {checks:[]}, result:{checks:[]}},
        site_url: '',
        check_type: '',
    })

    onMounted(() => {
        getResult();
    })

    async function getResult(){
        let result_token = route.params.result_token
        let url = import.meta.env.VITE_HOST + '/get_result';
        let response = await fetch(url,{
            method: 'POST',
            headers: new Headers({'content-type': 'application/json'}),
            body: JSON.stringify({
                result_token: result_token,
                with_site: true,
            })
        });
        let result = await response.json();
        console.log(result)
        data.result = JSON.parse(result.result.recom_content)
        console.log(data.result)
        data.check_type = result.result.check_type
        data.site_url = result.result.url
    }
</script>

<template>

    <h1>Рекомендации по {{ data.check_type == '152' ? '152-ФЗ' : 'безопасности' }} для сайта {{ data.site_url }}</h1>
    
    <div v-if="data.check_type == '152'">
        <div v-for="c,i in data.result.ai.checks">{{ c.comment }}</div>

        <div v-for="c,i in data.result.ai.plan" class="mt-3">
            
            <label><input type="checkbox" v-model="i.ok"> {{ c.who }} {{ c.text }}</label>
            
        </div>

        <div class="mt-3">{{ data.result.ai.summary }}</div>
    </div>

    <div v-else>
        <div v-for="c,i in data.result.result.checks">
            <h4>{{ c.title }}</h4>
            <div v-for="i in c.items">
                <span>[{{ i.ok ? 'v' :'x' }}]</span> <span>{{ i.text }}</span>
            </div>
            <div><i>{{ c.advice }}</i></div>
            <div>{{ c.summary }}</div>
            
        </div>
    </div>

    

</template>