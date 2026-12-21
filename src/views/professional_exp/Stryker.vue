<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
</script>


<template>
  <div class="sw-text">
      <FancyMarkdownRender src="../markdown/stryker/stryker.md"/>
  </div>
</template>

<style scoped>
.align-middle{
  align-items: center;
}

.small-text{
  font-size: 10px
}

</style>