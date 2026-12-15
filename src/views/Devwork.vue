<script setup lang="ts">
import GenericMarkdownRender from "../components/GenericMarkdownRender.vue"
import AsciiBorder from "../components/AsciiBorder.vue"
</script>

<template>
    <div class="sw-text">
        Text
        
        <AsciiBorder>

        </AsciiBorder>
        
        <AsciiBorder borderOnlyContent="true" class="hardcode-height">
            A dev area and I am typing and typing.
            <br/>
            Sometimes I want to make it larger
        </AsciiBorder>

        <AsciiBorder borderOnlyContent="false" class="hardcode-height">
            A dev area and I am typing and typing.
            <br/>
            Sometimes I want to make it larger
        </AsciiBorder>

        <AsciiBorder borderOnlyContent="true">
            <img class="img-generals" src="/images/motherboard.jpg"/>
        </AsciiBorder>


    </div>

</template>

<style scoped>

.hardcode-height{
    /* max-height: 500px; */
    height: 500px; 
    /* max-width: 200px; */
    
}



</style>