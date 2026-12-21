<script setup lang="ts">
import GenericMarkdownRender from "../components/GenericMarkdownRender.vue"
import FancyMarkdownRender from "@/components/FancyMarkdownRender.vue";
import AsciiBorder from "../components/AsciiBorder.vue"
</script>

<template>
    <div class="sw-text">

        <FancyMarkdownRender src="../markdown/myfancymd.md"/>

        <br/>
        <br/>
        <br/>
        Text
        
        <AsciiBorder borderOnlyContent="true">

        </AsciiBorder>

        <AsciiBorder borderOnlyContent="false">

        </AsciiBorder>
        
        <AsciiBorder borderOnlyContent="true" class="hardcode-height">
            border only content with hardcoded height
            <br/>
            Sometimes I want to make it larger
        </AsciiBorder>

        <AsciiBorder borderOnlyContent="false" class="hardcode-height">
            border the whole div pls
            <br/>
            Sometimes I want to make it larger
        </AsciiBorder>

        <br/><br/><br/>

        <AsciiBorder borderOnlyContent="true">
            <img class="img-generals" src="/images/motherboard.jpg"/>
        </AsciiBorder>


        <AsciiBorder borderOnlyContent="false" class="project-card hardcode-heights">
            <div class="project-card">
                <div class="project-image">
                    <!--img :src="project.image" :alt="project.title" /-->
                    SOme image
                </div>
                
                <div class="project-info">
                    <div class="project-heading">
                        <span class="project-title"> Project title</span>
                        <span class="project-year"> Some year</span>
                    </div>
        
                    <div class="project-description">
                        Hello this is a description that should be pretty long and yet shor to tell you what the project did
                    </div>
        
                    <div class="project-category">
                        [ A test category ]
                    </div>
                </div>
            </div>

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