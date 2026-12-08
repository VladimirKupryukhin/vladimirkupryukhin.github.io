<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
</script>


<template>
  <div class="sw-text">
    <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/prof-experience/stryker/stryker.md" breaks="false"/>
    <div class="master-center div-vertical align-middle">
      <AsciiBorder>
        <img class="img-general-small" src="/images/lp35.png"/>
      </AsciiBorder>
      <p class="master-center align-middle small-text">Image from Stryker. All rights are theirs</p>
    </div>
      <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/prof-experience/stryker/stryker_thoughts.md" breaks="false"/>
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