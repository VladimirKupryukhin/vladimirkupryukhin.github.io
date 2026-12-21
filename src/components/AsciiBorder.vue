<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef, nextTick } from "vue"
import { useElementSize } from '@vueuse/core'
import { vElementSize } from '@vueuse/components'

var myProps = defineProps<{
    borderOnlyContent: String
}>()

const width_css = ref("inherit")
const height_css = ref("inherit")

const vertical_stretch_css = ref("100%")

if (myProps.borderOnlyContent == "true"){
    width_css.value = "fit-content"
    height_css.value = "fit-content"

    vertical_stretch_css.value = "auto%"

    // console.log("true")
}


const topBorder = ref("")
const sideBorder = ref("")

const master_container_ref = useTemplateRef("master_container")


function calcBorder({ width, height }: { width: number, height: number}){
    // Get body font-size from body tag. See main.css for body css definition
    const bodyFontSize = parseFloat(getComputedStyle(document.body).fontSize)

    if (!master_container_ref.value) return

    const rect = master_container_ref.value.getBoundingClientRect()
    

    if (myProps.borderOnlyContent == "false"){
        width = rect.width
    }

    // console.log(width)
    // console.log(height)

    
    const dashWidthPx = bodyFontSize * 0.55
    const pipeHeightPx = bodyFontSize * 1.0 

    // Bad code, but works
    var offset = 0
    if (bodyFontSize != 20){
        offset = 0
    }
    
    const dashQuantity = Math.max(Math.floor(width / dashWidthPx) - offset, 0)
    topBorder.value = "+" + '-'.repeat(dashQuantity) + "+"
    
}
</script>


<template>
    <div ref="master_container" class="master-container vertical debug-div-borders" >
        <div ref="top-line" class="debug-div-border-blues">
            <pre>{{ topBorder }}</pre>
        </div>

        <div ref="middle_container" class="horizontal debug-div-border-blues" >
            <div ref="left-line" class="newline-remove vertical-line">
            </div>
            <div ref="content_container" v-element-size="calcBorder" class="debug-div-border-greens">
                <slot></slot>
            </div>
            <div ref="right-line" class="newline-remove vertical-line">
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
    height: v-bind(vertical_stretch_css)
    /* flex: 1; */

}

.vertical{
    display: flex;
    flex-direction: column;
    align-items: center;
}

pre{
    margin: 0px;
}

.newline-remove{
    line-height: 1;
}

.vertical-line {
    border-left: 2px solid #ffffff; /* Thickness, style, and color */
    /* height: 200px;                  Required for the line to appear */
    margin-left: 5px;
    margin-right: 5px;
    /* height: v-bind(width_css); */

}


</style>