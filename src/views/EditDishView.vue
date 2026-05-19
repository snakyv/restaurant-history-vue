<template>
  <section class="page">
    <div class="page-header">
      <div>
        <h1>{{ isEditing ? 'Редагування страви' : 'Додавання страви' }}</h1>
        <p>
          Заповніть форму та збережіть зміни у централізованому сховищі Vuex.
        </p>
      </div>
    </div>

    <div v-if="isEditing && !existingDish" class="empty-message">
      Страву для редагування не знайдено.
    </div>

    <DishForm
        v-else
        :key="id || 'new-dish'"
        :dish="existingDish"
        @save="saveDish"
        @cancel="$router.push('/admin')"
    />
  </section>
</template>

<script>
import { mapGetters } from 'vuex'
import DishForm from '../components/DishForm.vue'

export default {
  name: 'EditDishView',

  components: {
    DishForm
  },

  props: {
    id: {
      type: String,
      default: ''
    }
  },

  computed: {
    ...mapGetters('dishes', ['dishById']),

    isEditing() {
      return Boolean(this.id)
    },

    existingDish() {
      if (!this.id) {
        return null
      }

      return this.dishById(Number(this.id))
    }
  },

  methods: {
    saveDish(dish) {
      this.$store.dispatch('dishes/saveDish', dish)

      this.$router.push({
        name: 'admin'
      })
    }
  }
}
</script>