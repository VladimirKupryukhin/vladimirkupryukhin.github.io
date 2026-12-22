<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const myprops = defineProps<{
    src: string
}>()

const components = import.meta.glob('../markdown/**/*') // Hardcode all markdown in this 

const FancyMD = defineAsyncComponent(() => {
    const component = components[myprops.src]

    if (!component) {
        throw new Error(`Component not found: ${myprops.src}`)
    }

    return component() as Promise<any>
})
</script>

<template>
    <FancyMD />
</template>