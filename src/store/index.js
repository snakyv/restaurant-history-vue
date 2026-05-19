import { createStore } from 'vuex'
import dishes from './modules/dishes'
import history, { saveHistoryToStorage } from './modules/history'

const store = createStore({
    modules: {
        dishes,
        history
    }
})

store.subscribe((mutation, state) => {
    if (mutation.type.startsWith('history/')) {
        saveHistoryToStorage(state.history.items)
    }
})

export default store