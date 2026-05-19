import { HistoryCaretaker } from '../../patterns/historyMemento'

export const LOCAL_STORAGE_KEY = 'restaurant-view-history'

export function loadHistoryFromStorage() {
    if (typeof localStorage === 'undefined') {
        return []
    }

    try {
        const rawValue = localStorage.getItem(LOCAL_STORAGE_KEY)

        if (!rawValue) {
            return []
        }

        const parsedValue = JSON.parse(rawValue)

        if (!Array.isArray(parsedValue)) {
            return []
        }

        return parsedValue
    } catch {
        return []
    }
}

export function saveHistoryToStorage(items) {
    if (typeof localStorage === 'undefined') {
        return
    }

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items))
}

export function createHistoryState() {
    return {
        items: loadHistoryFromStorage(),
        maxItems: 5,
        caretaker: new HistoryCaretaker(10)
    }
}

export default {
    namespaced: true,

    state: createHistoryState,

    getters: {
        historyItems(state) {
            return state.items
        },

        hasHistory(state) {
            return state.items.length > 0
        },

        canRestore(state) {
            return state.caretaker.size > 0
        }
    },

    mutations: {
        ADD_VIEWED_DISH(state, dish) {
            if (!dish || !dish.id) {
                return
            }

            state.caretaker.backup(state.items)

            const historyItem = {
                id: Number(dish.id),
                name: dish.name,
                category: dish.category,
                price: Number(dish.price),
                viewedAt: new Date().toISOString()
            }

            const withoutDuplicate = state.items.filter(
                (item) => item.id !== historyItem.id
            )

            state.items = [historyItem, ...withoutDuplicate].slice(0, state.maxItems)
        },

        SET_HISTORY(state, items) {
            state.items = Array.isArray(items)
                ? items.slice(0, state.maxItems)
                : []
        },

        CLEAR_HISTORY(state) {
            state.caretaker.backup(state.items)
            state.items = []
        },

        RESTORE_PREVIOUS_HISTORY(state) {
            const restoredState = state.caretaker.undo()

            if (restoredState) {
                state.items = restoredState
            }
        },

        SET_MAX_ITEMS(state, value) {
            const preparedValue = Number(value)

            state.maxItems = preparedValue > 0 ? preparedValue : 5
            state.items = state.items.slice(0, state.maxItems)
        }
    }
}