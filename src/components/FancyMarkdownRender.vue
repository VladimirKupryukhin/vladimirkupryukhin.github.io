<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const myprops = defineProps<{
    src: string
}>()

const FancyMD = defineAsyncComponent(() =>
    // import(`../markdown/${myprops.src}.md`)
    import(`${myprops.src}`)
)


</script>

<template>
    <FancyMD />
</template>