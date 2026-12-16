<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
</script>


<template>
    <div class="sw-text">
        <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/atxpsu/atxpsu.md" breaks="false"/>
        
        <AsciiBorder borderOnlyContent="false">
            <img class="img-general" src="/images/atxpsu_colorwires.png"/>
        </AsciiBorder>

        <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/atxpsu/atxpsu2.md" breaks="false"/>

        <div class="mobile-vertical">
            <AsciiBorder borderOnlyContent="false">
                <img class="img-general smaller-img" src="/images/atxpsu1_left.png"/>
            </AsciiBorder>
            <AsciiBorder>
                <img class="img-general smaller-img" src="/images/atxpsu1_right.png"/>
            </AsciiBorder>
        </div>

        <AsciiBorder borderOnlyContent="true">
            <img class="img-general" src="/images/atxpsu_chaos1.png"/>
        </AsciiBorder>

        <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/atxpsu/atxpsu3.md" breaks="false"/>

        <div class="mobile-vertical">
            <AsciiBorder borderOnlyContent="false">
                <img class="img-general smaller-img" src="/images/atxpsu2_left.png"/>
            </AsciiBorder>
            <AsciiBorder borderOnlyContent="false">
                <img class="img-general smaller-img" src="/images/atxpsu2_right.png"/>
            </AsciiBorder>
        </div>

        <AsciiBorder borderOnlyContent="true">
            <img class="img-general-small" src="/images/atxpsu_all.jpg"/>
        </AsciiBorder>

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