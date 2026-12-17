<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
</script>


<template>
    <div class="sw-text">
        <FancyMarkdownRender src="../markdown/atxpsu/atxpsu.md"/>
    </div>


</template>

<style scoped>

.smaller-img{
    max-width: 15em;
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