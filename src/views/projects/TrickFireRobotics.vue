<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
</script>

<template>
    <div class="sw-text">
        <FancyMarkdownRender src="../markdown/trickfirerobotics/tfr.md"/>
    </div>

</template>