<template>
  <section class="page">
    <div v-if="dish" class="details-card">
      <span class="dish-card__category">
        {{ dish.category }}
      </span>

      <h1>{{ dish.name }}</h1>

      <p>{{ dish.description }}</p>

      <strong class="details-price">
        {{ dish.price }} грн
      </strong>

      <div class="form-actions">
        <RouterLink
            class="btn btn-primary"
            :to="{ name: 'edit-dish', params: { id: dish.id } }"
        >
          Редагувати
        </RouterLink>

        <RouterLink
            class="btn btn-secondary"
            to="/"
        >
          Назад до меню
        </RouterLink>
      </div>
    </div>

    <div v-else class="empty-message">
      Страву не знайдено.
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'DishDetailsView',

  props: {
    id: {
      type: String,
      required: true
    }
  },

  computed: {
    ...mapGetters('dishes', ['dishById']),

    dish() {
      return this.dishById(Number(this.id))
    }
  }
}
</script>