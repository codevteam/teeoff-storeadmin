<script setup lang="ts">
import { t } from '../i18n';
import TeeIcon from './TeeIcon.vue';
</script>

<template>
    <label class="tee-theme-control" :title="t('theme.dark')">
        <input class="tee-theme-toggle" type="checkbox" :aria-label="t('theme.dark')" />
        <TeeIcon name="moon" />
    </label>
</template>
