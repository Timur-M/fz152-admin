<script setup>
    import { ref, reactive, onMounted } from 'vue'
    
    const props = defineProps(
        {
            page: Number,
            pages: Number,
            func: null,
        }
    )

    let data = reactive({
        cities: {},
        new_name: null,
    })

    onMounted(() => {
        //
    })

    function getRange(start,end){
        const safeStart = Math.max(1, start);
        const safeEnd = Math.min(end, props.pages);
        const length = safeEnd - safeStart + 1;
        return length > 0 ? Array.from({ length }, (_, i) => safeStart + i) : [];
    }

</script>

<template>
    <ul class="pagination">

        <li class="page-item" v-if="props.page > 4">
            <a class="page-link" @click="props.func(1)">Первая</a>
        </li>

        <li class="page-item" v-if="props.page > 1">
            <a class="page-link" @click="props.func(props.page-1)">Назад</a>
        </li>

        <li class="page-item" v-if="props.page < 5" v-for="i in getRange(1, props.page-1)">
        <a class="page-link" @click="props.func(i)">{{ i }}</a>
        </li>

        <li class="page-item" v-if="props.page > 4" v-for="i in getRange(props.page-3, props.page-1)">
            <a class="page-link"  @click="props.func(i)">{{ i }}</a>
        </li>

        <li class="page-item" v-for="i in props.page < props.pages-3 ? getRange(props.page, props.page+3) : getRange(props.page, props.pages)">

            <a class="page-link"  @click="props.func(i)" :class="i == props.page ? 'active' : ''">{{ i }}</a>
        </li>

        <li class="page-item" v-if="props.page < props.pages">
            <a class="page-link" @click="props.func(props.page+1)">Вперед</a>
        </li>

        <li class="page-item" v-if="props.page < props.pages">
            <a class="page-link" @click="props.func(props.pages)">Последняя</a>
        </li>
    </ul>
</template>