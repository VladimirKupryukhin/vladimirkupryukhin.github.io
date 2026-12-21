import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      children: [
      ]
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/ProjectList.vue'),
      children: [
      ]
    },
    {
      path: '/projects/craneaerospace',
      name: 'craneaerospace',
      component: () => import('../views/projects/CraneAerospace.vue'),
    },
    {
      path: '/projects/tfrmotherboard',
      name: 'trickfire_motherboard',
      component: () => import('../views/projects/TrickFireMotherboard.vue'),
    },
    {
      path: '/projects/atxpsu',
      name: 'atx_psu',
      component: () => import('../views/projects/ATXPSU.vue'),
    },
        {
      path: '/projects/tfr',
      name: 'trickfirerobotics',
      component: () => import('../views/projects/TrickFireRobotics.vue'),
    },
    {
      path: '/profexp',
      name: 'professional_experience',
      component: () => import('../views/ProfessionalExperience.vue'),
      children: [
      ]
    },
    {
      path: '/profexp/stryker',
      name: 'stryker',
      component: () => import('../views/professional_exp/Stryker.vue'),
    },
        {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/Blog.vue'),
    },
        {
      path: '/devwork',
      name: 'devwork',
      component: () => import('../views/Devwork.vue'),
      children: [
      ]
    },

  ],
})

export default router

export const terminalPathHierarchy = 
  {
    path: "/",
    name: "home",
    children: [
      {
        path: "/projects",
        name: "projects",
        children: [
          {
            path: "/projects/atxpsu",
            name: "atx_psu",
            children: []
          },
          {
            path: "/projects/tfrmotherboard",
            name: "trickfire_motherboard",
            children: []
          },
          {
            path: "/projects/craneaerospace",
            name: "craneaerospace",
            children: []
          },

          {
            path: "/projects/tfr",
            name: "trickfire_robotics",
            children: []
          }
          
        ]
      },
      {
        path: "/profexp",
        name: "professional_experience",
        children: [
          {
            path: "/profexp/stryker",
            name: "stryker",
            children: []
          }
        ]
      },
      // {
      //   path: "/blog",
      //   name: "blog",
      //   children: []
      // }
      {
        path: "/devwork",
        name: "devwork",
        children: []
      }
    ]
  }


