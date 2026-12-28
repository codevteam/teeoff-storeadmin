<script setup lang="ts">
defineProps<{ name: string }>();
</script>

<template>
    <svg class="tee-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <template v-if="name === 'products'">
            <path d="m12 3.5 8 4v9L12 21l-8-4.5v-9zM4 7.5l8 4 8-4M12 11.5V21M8 5.5l8 4" />
        </template>
        <template v-else-if="name === 'categories'">
            <path d="M4 5h8l8 8-7 7-9-9z" /><circle cx="8.5" cy="8.5" r="1.2" />
        </template>
        <template v-else-if="name === 'settings'">
            <path d="M4 7h16M4 17h16" /><circle cx="9" cy="7" r="2.5" fill="var(--teeoff-surface)" />
            <circle cx="15" cy="17" r="2.5" fill="var(--teeoff-surface)" />
        </template>
        <template v-else-if="name === 'profile'">
            <circle cx="12" cy="8" r="3" /><path d="M5 20v-1a7 7 0 0 1 14 0v1" />
        </template>
        <template v-else-if="name === 'orders'">
            <rect x="5" y="5" width="14" height="16" rx="2" /><path d="M9 5V3h6v2M8 10h8M8 14h8M8 18h4" />
        </template>
        <template v-else-if="name === 'store'">
            <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 4v5M7 15h5" />
        </template>
        <template v-else-if="name === 'globe'">
            <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18" />
        </template>
        <template v-else-if="name === 'exit'">
            <path d="M10 4H5v16h5M9 12h12m-5-5 5 5-5 5" />
        </template>
        <template v-else-if="name === 'menu'"><path d="M4 7h16M4 12h16M4 17h16" /></template>
        <template v-else-if="name === 'moon'"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z" /></template>
    </svg>
</template>
