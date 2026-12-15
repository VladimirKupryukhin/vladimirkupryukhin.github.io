<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef, nextTick } from "vue"
import { useElementSize } from '@vueuse/core'
import { vElementSize } from '@vueuse/components'

var myProps = defineProps<{
    borderOnlyContent: String
}>()

// const width_css = ref(myProps.width_css)

const width_css = ref("inherit")
const height_css = ref("inherit")

if (myProps.borderOnlyContent == "true"){
    width_css.value = "fit-content"
    height_css.value = "fit-content"

    console.log("true")
}


const topBorder = ref("")
const sideBorder = ref("")

const master_container_ref = useTemplateRef("master_container")


function calcBorder({ width, height }: { width: number, height: number}){
    // Get body font-size from body tag. See main.css for body css definition
    const bodyFontSize = parseFloat(getComputedStyle(document.body).fontSize)

    // const {width, height} = useElementSize(master_container_ref)

    // console.log(width)
    // console.log(height)

    if (!master_container_ref.value) return

    const rect = master_container_ref.value.getBoundingClientRect()
    
    // console.log(rect.width)
    // console.log(rect.height)

    if (myProps.borderOnlyContent == "false"){
        height = rect.height
        width = rect.width
    }
    
    
    // console.log("what is going on")
    console.log(bodyFontSize)
    
    const dashWidthPx = bodyFontSize * 0.6
    const pipeHeightPx = bodyFontSize * 1.3
    
    const dashQuantity = Math.ceil(width / dashWidthPx)
    topBorder.value = "+" + '-'.repeat(dashQuantity) + "+"
    
    const pipeQuantity = Math.ceil(height / pipeHeightPx)
    sideBorder.value = '|\n'.repeat(pipeQuantity)
}



</script>


<template>
    <div ref="master_container" class="master-container vertical debug-div-border" >
        <div ref="top-line" class="debug-div-border-blues">
            <pre>{{ topBorder }}</pre>
        </div>

        <div ref="middle_container" class="horizontal debug-div-border-greens" >
            <div ref="left-line" class=" left-bar">
                <pre>{{ sideBorder }}</pre>
                
            </div>
            <div ref="content_container" v-element-size="calcBorder" class="debug-div-border-greens">
                <slot></slot>
            </div>
            <div ref="right-line">
                <pre>{{ sideBorder }}</pre>
            </div>
        </div>

        <div ref="bottom_line">
            <pre>{{ topBorder }}</pre>
        </div>
    </div>
</template>

<style scoped>

.master-container{
    display: flex;
    /* height: inherit; */

    height: v-bind(height_css);
    width: v-bind(width_css);

}

.horizontal{
    display: flex;
    /* align-items: center; */
    justify-content: space-between;
    /* align-items: stretch; */
    width: 100%;

}

.left-bar{
    align-self: flex-start;
}

.vertical{
    display: flex;
    flex-direction: column;
    align-items: center;
}

pre{
    margin: 0px;
}


</style>