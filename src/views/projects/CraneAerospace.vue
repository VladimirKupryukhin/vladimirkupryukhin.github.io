<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
</script>

<template>
  <div class="sw-text">

    <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/craneaerospace/crane1.md" breaks="false"/>

    <div class="master-center">
      <AsciiBorder>
        <img class="img-general" src="/images/craneaero_heatsync.png"/>
      </AsciiBorder>
    </div>
    <div class="master-center">
      <AsciiBorder>
        <img class="img-general" src="/images/craneaero_allinstalled.jpg"/>
      </AsciiBorder>
    </div>

    <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/craneaerospace/crane2.md" breaks="false"/>

    <div class="mobile-vertical">
      <AsciiBorder>
        <img class="img-general-small" src="/images/craneaero_secondaryboardrender.png"/>
      </AsciiBorder>
      <AsciiBorder>
        <img class="img-general-small" src="/images/craneaero_secondaryboardreal.jpg"/>
      </AsciiBorder>
    </div>

    <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/craneaerospace/crane3.md" breaks="false"/>

    <div class="master-center">
      <AsciiBorder>
        <img class="img-general" src="/images/craneaero_results.png"/>
      </AsciiBorder>
    </div>

    <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/craneaerospace/crane4.md" breaks="false"/>


    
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