<script setup>
    import { authState } from '../authState';
</script>

<template>
    <header v-if="authState.isAuth" class="top-header">
        <div class="top-header__inner">
            <RouterLink class="top-header__brand" to="/">
                <div>
                    <div class="top-header__title">152-ФЗ<span>.РУС</span></div>
                    <div class="top-header__sub">админ-панель</div>
                </div>
            </RouterLink>
            <div class="top-header__right">
                <div class="top-header__balance">
                    <span class="top-header__balance-label">Раздел</span>
                    <strong class="top-header__balance-sum" style="font-size:18px;">Администрирование</strong>
                </div>
            </div>
        </div>
    </header>
</template>
