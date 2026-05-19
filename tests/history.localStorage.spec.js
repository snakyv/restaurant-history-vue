import { describe, it, expect, beforeEach } from 'vitest'
import {
    LOCAL_STORAGE_KEY,
    createHistoryState,
    saveHistoryToStorage
} from '../src/store/modules/history'

describe('history localStorage restoring', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('restores history from localStorage during state initialization', () => {
        localStorage.setItem(
            LOCAL_STORAGE_KEY,
            JSON.stringify([
                {
                    id: 3,
                    name: 'Цезар з куркою',
                    category: 'Салати',
                    price: 165,
                    viewedAt: '2026-01-01T10:00:00.000Z'
                }
            ])
        )

        const state = createHistoryState()

        expect(state.items).toHaveLength(1)
        expect(state.items[0].id).toBe(3)
        expect(state.items[0].name).toBe('Цезар з куркою')
    })

    it('saves history to localStorage', () => {
        const items = [
            {
                id: 5,
                name: 'Стейк з лосося',
                category: 'Основні страви',
                price: 320,
                viewedAt: '2026-01-01T10:00:00.000Z'
            }
        ]

        saveHistoryToStorage(items)

        const savedValue = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY))

        expect(savedValue).toHaveLength(1)
        expect(savedValue[0].id).toBe(5)
    })
})