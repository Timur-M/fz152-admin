<script setup>
    import { computed, reactive, onMounted } from 'vue'
    import { readableUrl } from '../readableUrl'
    import { useRoute, useRouter } from 'vue-router'

    const route = useRoute()

    let data = reactive({
        result: { ai: {checks:[], plan:[], summary: ''}, result:{checks:[]}},
        site_url: '',
        check_type: '',
        ready: false,
        error: false,
    })

    const aiChecks = computed(() => Array.isArray(data.result?.ai?.checks) ? data.result.ai.checks : [])
    const aiPlan = computed(() => Array.isArray(data.result?.ai?.plan) ? data.result.ai.plan : [])
    const secChecks = computed(() => Array.isArray(data.result?.result?.checks) ? data.result.result.checks : [])

    onMounted(() => {
        getResult();
    })

    async function getResult(){
        try {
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
            let content = result.result.recom_content
            if (typeof content === 'string') content = JSON.parse(content)
            data.result = content || { ai: {checks:[], plan:[], summary: ''}, result:{checks:[]} }
            console.log(data.result)
            data.check_type = result.result.check_type
            data.site_url = result.result.url
            data.ready = true
        } catch {
            data.error = true
        }
    }
</script>

<template>
    <div class="check-page">
        <p v-if="data.error" class="check-empty">Не удалось открыть результат проверки.</p>
        <p v-else-if="!data.ready" class="check-empty">Загружаем результат…</p>

        <template v-else>
            <header class="check-head">
                <h1>Рекомендации по {{ data.check_type == '152' ? '152-ФЗ' : 'безопасности' }}</h1>
                <p v-if="data.site_url" class="check-url">{{ readableUrl(data.site_url) }}</p>
            </header>

            <div v-if="data.check_type == '152'">
                <section v-if="aiChecks.length" class="check-list check-list--comments">
                    <div v-for="(c, i) in aiChecks" :key="'c-' + i" class="check-item">
                        <span>{{ c.comment }}</span>
                    </div>
                </section>

                <section class="check-list">
                    <label
                        v-for="(c, i) in aiPlan"
                        :key="'p-' + i"
                        class="check-item"
                    >
                        <input type="checkbox" v-model="c.ok">
                        <span>{{ c.who }} {{ c.text }}</span>
                    </label>
                </section>

                <p v-if="data.result.ai?.summary" class="mt-3">{{ data.result.ai.summary }}</p>
            </div>

            <div v-else>
                <article v-for="(c, i) in secChecks" :key="'sec-' + i" class="sec-check">
                    <h4>{{ c.title }}</h4>
                    <div v-for="(item, itemIndex) in (c.items || [])" :key="itemIndex" class="sec-check__item">
                        <span class="sec-check__mark" :class="item.ok ? 'is-ok' : 'is-fail'">[{{ item.ok ? 'v' : 'x' }}]</span>
                        <span>{{ item.text }}</span>
                    </div>
                    <div class="sec-check__advice">{{ c.advice }}</div>
                    <div class="sec-check__summary">{{ c.summary }}</div>
                </article>
            </div>
        </template>
    </div>
</template>
