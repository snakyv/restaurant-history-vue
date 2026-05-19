<template>
  <article class="dish-card">
    <div class="dish-card__top">
      <span class="dish-card__category">{{ dish.category }}</span>
      <strong class="dish-card__price">{{ dish.price }} грн</strong>
    </div>

    <h3>{{ dish.name }}</h3>

    <p>{{ dish.description }}</p>

    <div class="dish-card__actions">
      <RouterLink
          :to="{ name: 'dish-details', params: { id: dish.id } }"
          class="btn btn-secondary"
      >
        Детально
      </RouterLink>

      <button
          v-if="isAdmin"
          class="btn btn-primary"
          type="button"
          @click="$emit('edit')"
      >
        Редагувати
      </button>

      <button
          v-if="isAdmin"
          class="btn btn-danger"
          type="button"
          @click="$emit('delete')"
      >
        Видалити
      </button>
    </div>
  </article>
</template>

<script>
export default {
  name: 'DishCard',

  props: {
    dish: {
      type: Object,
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