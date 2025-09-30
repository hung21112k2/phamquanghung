<template>
<div class="card p-4 text-slate-700">
<p class="text-xs text-slate-500">{{ title }}</p>
<p class="mt-1 text-2xl font-bold">{{ value }}</p>
<slot />
</div>
</template>
<script setup>
defineProps({ title: String, value: [String, Number] })
</script>