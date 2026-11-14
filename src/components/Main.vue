<script setup>
    import { reactive } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    
	const router = useRouter()
    const route = useRoute()

    let data = reactive({
        host: import.meta.env.VITE_HOST,
    })

    

</script>

<template>

    <div>
        Main
    </div>
    
</template>