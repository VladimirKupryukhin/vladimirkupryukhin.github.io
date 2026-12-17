<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
</script>

<template>
  <div class="sw-text">
    <FancyMarkdownRender src="../markdown/craneaerospace/cranemd.md"/>

    
  </div>
</template>

<style scope>

.image-style {
    max-width: 20em;
    height: 100%;
    object-fit: contain;
}
.results-image-style {
    max-width: 35em;
    height: 100%;
    object-fit: contain;
}

.gif-style {
  max-width: 20em;
    height: 100%;
    object-fit: contain;
}

.mobile-vertical{
  display: flex;
  justify-content: center;
}


@media (max-width: 600px){
  .mobile-vertical{
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  }
}


</style>