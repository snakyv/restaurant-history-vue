import { describe, it, expect, beforeEach } from 'vitest'
import historyModule from '../src/store/modules/history'

describe('history mutations', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('adds viewed dish to the beginning of history', () => {
        const state = historyModule.state()

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 1,
            name: 'Борщ український',
            category: 'Супи',
            price: 120
        })

        expect(state.items).toHaveLength(1)
        expect(state.items[0].id).toBe(1)
        expect(state.items[0].name).toBe('Борщ український')
    })

    it('does not duplicate dish and moves existing dish to the beginning', () => {
        const state = historyModule.state()

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 1,
            name: 'Борщ український',
            category: 'Супи',
            price: 120
        })

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 2,
            name: 'Цезар з куркою',
            category: 'Салати',
            price: 165
        })

        historyModule.mutations.ADD_VIEWED_DISH(state, {
            id: 1,
            name: 'Борщ український',
            category: 'Супи',
            price: 120
        })

        expect(state.items).toHaveLength(2)
        expect(state.items[0].id).toBe(1)
        expect(state.items[1].id).toBe(2)
    })
})