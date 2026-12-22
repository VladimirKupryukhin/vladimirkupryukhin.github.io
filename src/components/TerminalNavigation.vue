<script setup lang="ts">
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { ref, useTemplateRef, onMounted, reactive, watch } from "vue"
import CommandInput from "./CommandInput.vue"
import { terminalPathHierarchy } from "../router/index.ts"
import type { RouteRecordNormalized } from 'vue-router';

var route = useRoute()
var router = useRouter()

const myitems = ref([
    "projects", "/", "/profexp/stryker"
])

interface RouteNode {
    path: string;
    name: string;
    children?: RouteNode[]; // Optional so leaf nodes don't require it
}

const pwdlist = ref<RouteRecordNormalized[]>([])

const lsList = ref<RouteNode[]>([])

const itemRefs = useTemplateRef("routerLinkLSList")
const pwdListRef = useTemplateRef("routerLinkPWDList")

watch(() => route.path, (newPath) => {
    // console.log('Updated path:', newPath)
    updatePWDandLS()
    
})

function updatePWDandLS(){
    var allPaths = router.getRoutes()
    // console.log(allPaths)

    const currentPathObj = allPaths.find(item => item.path === route.path)

    if(currentPathObj == undefined){
        return
    }

    // console.log(currentPathObj)

    var splitPath = currentPathObj.path.split("/")
    
    if (splitPath[1] == "")
    {
        splitPath = ["/"]
    }
    else
    {
        splitPath[0] = "/"
    }
    
    // console.log(splitPath)

    pwdlist.value = []
    var currentPath = "/"
    var currentPathObject = allPaths.find(item => item.path === splitPath[0])
    
    if(currentPathObject == undefined){
        return
    }

    pwdlist.value.push(currentPathObject)

    for (let index = 1; index < splitPath.length; index++){
        currentPath += splitPath[index]
        var currentPathObject = allPaths.find(item => item.path === currentPath)

        if (currentPathObject){
            pwdlist.value.push(currentPathObject)
    
            currentPath += "/"
        }

    }

    
    // Find the latest child in terminalPayhHierarchy

    lsList.value = []

    // console.log("here")
    var currentRoot = terminalPathHierarchy

    var reconstructedPath = "/"

    for (let index = 1; index < splitPath.length; index++){
        reconstructedPath += splitPath[index]
        // console.log(reconstructedPath)

        let mypath = currentRoot.children.find(item => item.path === reconstructedPath)
        if (mypath){
            currentRoot = mypath
        }
        // console.log(currentRoot)


        reconstructedPath += "/"
    }


    for (let index = 0; index < currentRoot.children.length; index++){
        const myChild = currentRoot.children[index]
        if(myChild){
            lsList.value.push(myChild)
        }
    }
}

onMounted(async () =>{
    await router.isReady()
    updatePWDandLS()
})
</script>

<template>
    <div class="div-vertical">
        <nav>
            <CommandInput command="pwd" class="mobile-text"/>
            <div class="overflow-div mobile-text">
                <RouterLink v-for="item in pwdlist" ref="routerLinkPWDList" class="navbar-master sw-text nav-link" :to="item.path">/{{ item.name }}</RouterLink>
            </div>
            <CommandInput command="ls" class="mobile-text"/>
            <div class="overflow-div mobile-text">
                <RouterLink v-for="item in lsList" ref="routerLinkLSList" class="navbar-master sw-text ls-result nav-link" :to="item.path">📁{{ item.name }}</RouterLink>
            </div>
        </nav>
        <RouterView/>
    </div>
</template>

<style scoped>

.ls-result{
    color: #40bde3;
    padding-right: 10px
}

.overflow-div{
    overflow-wrap: break-word; /* Breaks long words onto the next line if they overflow */
    white-space: normal;       /* Ensures wrapping isn't disabled by a parent element */
}

.random-color{
    color: hsl(random(0, 360) 30% 50%);
}

.nav-link {
    /* text-decoration: none; */
    transition: color 0.15s ease;
}

@media (hover: hover){
    .nav-link:hover {
        color: #ffffff;
        background-color: #333333;
        cursor: pointer;
    }
}


@media (max-width: 600px) {
    .nav-link {
        display: block;
        /* text-decoration: none; */
        transition: color 0.15s ease;
    }

    .mobile-text{
        font-size: larger;
    }
}





</style>

