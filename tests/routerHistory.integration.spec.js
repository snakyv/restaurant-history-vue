import { describe, it, expect, beforeEach } from 'vitest'
import router from '../src/router'
import store from '../src/store'

describe('router and history integration', () => {
    beforeEach(async () => {
        localStorage.clear()
        store.commit('history/SET_HISTORY', [])

        if (router.currentRoute.value.path !== '/') {
            await router.push('/')
        }
    })

    it('adds dish to history after opening details route', async () => {
        await router.push({
            name: 'dish-details',
            params: {
                id: 1
            }
        })

        expect(store.state.history.items).toHaveLength(1)
        expect(store.state.history.items[0].id).toBe(1)
    })

    it('adds dish to history after opening edit route', async () => {
        await router.push({
            name: 'edit-dish',
            params: {
                id: 2
            }
        })

        expect(store.state.history.items).toHaveLength(1)
        expect(store.state.history.items[0].id).toBe(2)
    })
})