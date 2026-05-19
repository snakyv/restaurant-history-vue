<template>
  <div class="dish-list">
    <p v-if="dishes.length === 0" class="empty-message">
      Страви не знайдено.
    </p>

    <DishCard
        v-for="dish in dishes"
        :key="dish.id"
        :dish="dish"
        :is-admin="isAdmin"
        @edit="$emit('edit', dish)"
        @delete="$emit('delete', dish.id)"
    />
  </div>
</template>

<script>
import DishCard from './DishCard.vue'

export default {
  name: 'DishList',

  components: {
    DishCard
  },

  props: {
    dishes: {
      type: Array,
      required: true
    },

    isAdmin: {
      type: Boolean,
      default: false
    }
  },

  emits: ['edit', 'delete']
}
</script>