import { createRouter, createWebHistory } from "vue-router";
import Home from '../../views/home.vue';
import About from '../../views/about.vue'
import contact from "../../views/contact.vue";
import userDetails from "../../views/userDetails.vue";

const routes = [
    {path: '/', component: Home},
    {path: '/about', component: About},
    {path: '/contact', component: contact},
    {path: '/users/:id', component: userDetails}
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;