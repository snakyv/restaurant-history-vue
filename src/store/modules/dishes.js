const initialDishes = [
    {
        id: 1,
        name: 'Борщ український',
        description: 'Традиційний борщ зі сметаною, зеленню та пампушками.',
        price: 120,
        category: 'Супи'
    },
    {
        id: 2,
        name: 'Крем-суп грибний',
        description: 'Ніжний крем-суп із печериць з вершками та сухариками.',
        price: 135,
        category: 'Супи'
    },
    {
        id: 3,
        name: 'Цезар з куркою',
        description: 'Салат із курячим філе, грінками, пармезаном та соусом Цезар.',
        price: 165,
        category: 'Салати'
    },
    {
        id: 4,
        name: 'Грецький салат',
        description: 'Овочевий салат із сиром фета, маслинами та оливковою олією.',
        price: 145,
        category: 'Салати'
    },
    {
        id: 5,
        name: 'Стейк з лосося',
        description: 'Запечений лосось із лимонним соусом та овочами.',
        price: 320,
        category: 'Основні страви'
    },
    {
        id: 6,
        name: 'Паста Карбонара',
        description: 'Італійська паста з беконом, вершковим соусом та пармезаном.',
        price: 210,
        category: 'Основні страви'
    },
    {
        id: 7,
        name: 'Чізкейк',
        description: 'Класичний сирний десерт із ягідним соусом.',
        price: 125,
        category: 'Десерти'
    },
    {
        id: 8,
        name: 'Лимонад домашній',
        description: 'Освіжаючий лимонад із лимоном, м’ятою та льодом.',
        price: 80,
        category: 'Напої'
    }
]

export default {
    namespaced: true,

    state: () => ({
        categories: ['Супи', 'Салати', 'Основні страви', 'Десерти', 'Напої'],
        dishes: [...initialDishes]
    }),

    getters: {
        allDishes(state) {
            return state.dishes
        },

        dishById: (state) => (id) => {
            return state.dishes.find((dish) => dish.id === Number(id))
        },

        filteredDishes: (state) => (category, query) => {
            const normalizedQuery = query.trim().toLowerCase()

            return state.dishes.filter((dish) => {
                const matchesCategory = !category || dish.category === category
                const matchesQuery =
                    !normalizedQuery ||
                    dish.name.toLowerCase().includes(normalizedQuery) ||
                    dish.description.toLowerCase().includes(normalizedQuery)

                return matchesCategory && matchesQuery
            })
        }
    },

    mutations: {
        ADD_DISH(state, dish) {
            const newDish = {
                ...dish,
                id: Date.now()
            }

            state.dishes.push(newDish)
        },

        UPDATE_DISH(state, updatedDish) {
            const index = state.dishes.findIndex((dish) => dish.id === updatedDish.id)

            if (index !== -1) {
                state.dishes.splice(index, 1, updatedDish)
            }
        },

        DELETE_DISH(state, id) {
            state.dishes = state.dishes.filter((dish) => dish.id !== Number(id))
        }
    },

    actions: {
        saveDish({ commit, getters }, dish) {
            const preparedDish = {
                ...dish,
                id: dish.id ? Number(dish.id) : undefined,
                price: Number(dish.price)
            }

            if (preparedDish.id && getters.dishById(preparedDish.id)) {
                commit('UPDATE_DISH', preparedDish)
            } else {
                commit('ADD_DISH', preparedDish)
            }
        }
    }
}