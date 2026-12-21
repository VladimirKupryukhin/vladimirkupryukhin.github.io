<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const myprops = defineProps<{
    src: string
}>()

const FancyMD = defineAsyncComponent(() =>
    import(`${myprops.src}`)
)
</script>

<template>
    <FancyMD />
</template>