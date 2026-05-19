import { describe, it, expect, beforeEach } from 'vitest'
import historyModule from '../src/store/modules/history'

describe('history queue limit', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('keeps only limited number of viewed dishes', () => {
        const state = historyModule.state()

        historyModule.mutations.SET_MAX_ITEMS(state, 3)

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 1,
            name: 'Dish 1',
            category: 'Test',
            price: 10
        })

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 2,
            name: 'Dish 2',
            category: 'Test',
            price: 20
        })

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 3,
            name: 'Dish 3',
            category: 'Test',
            price: 30
        })

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 4,
            name: 'Dish 4',
            category: 'Test',
            price: 40
        })

        expect(state.items).toHaveLength(3)
        expect(state.items.map((item) => item.id)).toEqual([4, 3, 2])
    })
})