
<script setup lang="ts">
import AsciiBorder from "../components/AsciiBorder.vue"

interface Project {
    title: string;
    category: string;
    year: string;
    image: string;
    description: string;
    route?: string;
}

const projects: Project[] = [
    {
        title: "Bench Power Supply from a Computer ATX PSU",
        category: "PERSONAL | 3D Printing",
        year: "2026",
        image: "images/atxpsu.jpg",
        description: "A fun project converting an old computer power supply unit into a bench power supply unit. Adding an additional power supply to my homelab is nice.",
        route: "/projects/atxpsu"
    },
    {
        title: "TrickFire 'Motherboard' PCB",
        category: "ELECTRONICS | PCB",
        year: "2025",
        image: "images/motherboard.jpg",
        description: "A PCB to supply power and control to stepper/servo motors while providing a control interface to the main computer over USB.",
        route: "/projects/tfrmotherboard"
    },
    {
        title: "Crane Aerospace Capstone",
        category: "ELECTRONICS | PCB | TESTING",
        year: "2024-2025",
        image: "images/craneaero_front.jpg",
        description: "Degree project about exploring the feasbility of using heated air to stress test Crane Aerospace's products.",
        route: "/projects/craneaerospace"
    },

    {
        title: "TrickFire Robotics Team",
        category: "ROBOTICS | SOFTWARE | HARDWARE",
        year: "2021-2025",
        image: "images/trickfirerobot.jpg",
        description: "Joining as a college freshman, I developed software and hardware for the robotics team. Over time, my tenure rewarded me team presidency and software lead.",
        route: "/projects/tfr"
    }
];
</script>

<template>
<div class="project-page">
    <br/>
    <div class="project-grid">
    <RouterLink
        v-for="project in projects"
        :key="project.title"
        :to="project.route || '#'"
        class="project">

        <AsciiBorder borderOnlyContent="false" class="project-card">
            <div class="project-card">
                <div class="project-image">
                    <img :src="project.image" :alt="project.title" />
                </div>
                
                <div class="project-info">
                    <div class="project-heading">
                        <span class="project-title">{{ project.title }}</span>
                        <span class="project-year">{{ project.year }}</span>
                    </div>
        
                    <div class="project-description">
                        {{ project.description }}
                    </div>
        
                    <div class="project-category">
                        [ {{ project.category }} ]
                    </div>
                </div>
            </div>

        </AsciiBorder>
    </RouterLink>
    </div>
</div>
</template>

<style scoped>

.project-card {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.project-page {
width: 100%;
font-family: monospace;
color: white;
}


.page-heading {
display: flex;
justify-content: space-between;
color: #999;
border-bottom: 1px solid #444;
padding-bottom: 10px;
margin-bottom: 20px;
}

.project-grid {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 28px 20px;
}

.project {
color: inherit;
text-decoration: none;
min-width: 0;
height: 100%
}

.project-image {
width: 100%;
aspect-ratio: 4 / 3;
overflow: hidden;
background: #171717;
}

.project-image img {
width: 100%;
height: 100%;
object-fit: cover;
display: block;
transition: opacity 0.2s ease;
}

.project:hover .project-image img {
opacity: 0.75;
}

.project-info {
padding-top: 10px;
}

.project-heading {
display: flex;
justify-content: space-between;
gap: 10px;
}

.project-title {
font-weight: bold;
}

.project-year {
color: #888;
flex-shrink: 0;
}

.project-description {
color: #aaa;
margin-top: 5px;
font-size: 0.9em;
}

.project-category {
color: #6eaaa0;
margin-top: 8px;
font-size: 0.8em;
}

@media (max-width: 600px) {
.project-grid {
    grid-template-columns: 1fr;
    gap: 24px;
}
}
</style>