<script setup>
	import Left from './components/Left.vue'
	
</script>

<template>
	<div class="row g-0">
		<div id="left"><Left /></div>
		<div class="col" id="right">
			<div class="container-fluid">
			
			<RouterView />
			</div>
		</div>
	</div>
</template>
