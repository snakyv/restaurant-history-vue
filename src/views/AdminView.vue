<template>
  <section class="page">
    <div class="page-header">
      <div>
        <h1>Адмінпанель</h1>
        <p>
          У цьому розділі можна додавати, редагувати та видаляти страви меню.
        </p>
      </div>

      <RouterLink
          class="btn btn-primary"
          :to="{ name: 'edit-dish' }"
      >
        Додати страву
      </RouterLink>
    </div>

    <DishList
        :dishes="dishes"
        :is-admin="true"
        @edit="openEditPage"
        @delete="deleteDish"
    />
  </section>
</template>

<script>
import { mapState } from 'vuex'
import DishList from '../components/DishList.vue'

export default {
  name: 'AdminView',

  components: {
    DishList
  },

  computed: {
    ...mapState('dishes', ['dishes'])
  },

  methods: {
    openEditPage(dish) {
      this.$router.push({
        name: 'edit-dish',
        params: {
          id: dish.id
        }
      })
    },

    deleteDish(id) {
      const confirmed = confirm('Видалити цю страву?')

      if (confirmed) {
        this.$store.commit('dishes/DELETE_DISH', id)
      }
    }
  }
}
</script>