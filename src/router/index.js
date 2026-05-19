import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

import MenuView from '../views/MenuView.vue'
import AdminView from '../views/AdminView.vue'
import DishDetailsView from '../views/DishDetailsView.vue'
import EditDishView from '../views/EditDishView.vue'
import HistoryView from '../views/HistoryView.vue'

const routes = [
    {
        path: '/',
        name: 'menu',
        component: MenuView
    },
    {
        path: '/admin',
        name: 'admin',
        component: AdminView
    },
    {
        path: '/dish/:id',
        name: 'dish-details',
        component: DishDetailsView,
        props: true
    },
    {
        path: '/edit/:id?',
        name: 'edit-dish',
        component: EditDishView,
        props: true
    },
    {
        path: '/history',
        name: 'history',
        component: HistoryView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export function trackDishView(to) {
    const shouldTrack =
        to.name === 'dish-details' || to.name === 'edit-dish'

    if (!shouldTrack || !to.params.id) {
        return
    }

    const dishId = Number(to.params.id)

    if (!Number.isFinite(dishId)) {
        return
    }

    const dish = store.getters['dishes/dishById'](dishId)

    if (dish) {
        store.commit('history/ADD_VIEWED_DISH', dish)
    }
}

router.afterEach((to) => {
    trackDishView(to)
})

export default router