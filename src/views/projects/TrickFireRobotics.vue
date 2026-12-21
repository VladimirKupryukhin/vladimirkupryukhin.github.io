<script setup lang="ts">
import AsciiBorder from "../../components/AsciiBorder.vue"
import GenericMarkdownRender from "@/components/GenericMarkdownRender.vue";
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
</script>

<template>
    <div class="sw-text">
        <!--GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/trickfire/tfr1.md"/>
        <AsciiBorder borderOnlyContent="true">
            <img class="img-general" src="/images/tfrarm1.jpg"/>
        </AsciiBorder>
        <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/trickfire/tfr2.md"/>
        <AsciiBorder borderOnlyContent="true">
            <img class="img-general-small" src="/images/moteus1.png"/>
        </AsciiBorder>
                <AsciiBorder borderOnlyContent="true">
            <img class="img-general-small" src="/images/tfrrover1.png"/>
        </AsciiBorder>
        <GenericMarkdownRender markdownfilesource="/vladkupr.github.io/markdown/projects/trickfire/tfr3.md"/-->

        <FancyMarkdownRender src="../markdown/trickfirerobotics/tfr.md"/>
    </div>

</template>