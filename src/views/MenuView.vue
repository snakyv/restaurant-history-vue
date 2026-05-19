<template>
  <section class="page">
    <div class="page-header">
      <div>
        <h1>Меню ресторану</h1>
        <p>
          Переглядайте страви, фільтруйте їх за категоріями та відкривайте
          детальну інформацію.
        </p>
      </div>
    </div>

    <div class="controls">
      <input
          v-model="searchQuery"
          type="search"
          placeholder="Пошук за назвою або описом..."
      />

      <select v-model="activeCategory">
        <option value="">Усі категорії</option>
        <option
            v-for="category in categories"
            :key="category"
            :value="category"
        >
          {{ category }}
        </option>
      </select>

      <select v-model="sortOrder">
        <option value="">Без сортування</option>
        <option value="asc">Ціна: від меншої</option>
        <option value="desc">Ціна: від більшої</option>
      </select>
    </div>

    <DishList :dishes="displayedDishes" />
  </section>
</template>

<script>
import { mapGetters, mapState } from 'vuex'
import DishList from '../components/DishList.vue'

export default {
  name: 'MenuView',

  components: {
    DishList
  },

  data() {
    return {
      searchQuery: '',
      activeCategory: '',
      sortOrder: ''
    }
  },

  computed: {
    ...mapState('dishes', ['categories']),
    ...mapGetters('dishes', ['filteredDishes']),

    displayedDishes() {
      const result = this.filteredDishes(this.activeCategory, this.searchQuery)

      if (this.sortOrder === 'asc') {
        return [...result].sort((a, b) => a.price - b.price)
      }

      if (this.sortOrder === 'desc') {
        return [...result].sort((a, b) => b.price - a.price)
      }

      return result
    }
  }
}
</script>