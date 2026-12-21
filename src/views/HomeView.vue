<script setup lang="ts">
import GenericMarkdownRender from "../components/GenericMarkdownRender.vue"
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
</script>


<template>
    <div class="sw-text">
        <!--h1>This is a home page</h1-->
        <!--GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/homepage/homepage.md" breaks="false"/-->
        <FancyMarkdownRender src="../markdown/homepage/homepage.md"/>
    </div>
</template>
