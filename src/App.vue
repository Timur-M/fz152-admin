<script setup>
	import Left from './components/Left.vue'
	import TopHeader from './components/TopHeader.vue'
	import { authState } from './authState'
</script>

<template>
	<div class="app" :class="{ 'app--guest': !authState.isAuth }">
		<TopHeader />

		<div class="app-shell" :class="{ 'app-shell--guest': !authState.isAuth }">
			<aside v-if="authState.isAuth" id="left" class="side">
				<div class="brand">
					<div class="brand__name">152-ФЗ<span>.РУС</span></div>
					<div class="brand__tag">админ-панель</div>
				</div>
				<Left />
			</aside>
			<main class="main" id="right">
				<div v-if="!authState.isAuth" class="brand brand--guest">
					<div class="brand__name">152-ФЗ<span>.РУС</span></div>
					<div class="brand__tag">админ-панель</div>
				</div>
				<div class="main__body">
					<RouterView />
				</div>
			</main>
		</div>
	</div>
</template>
