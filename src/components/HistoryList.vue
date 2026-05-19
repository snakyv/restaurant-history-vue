<template>
  <section class="history">
    <div class="history__header">
      <div>
        <h2>Останні переглянуті страви</h2>
        <p>
          Тут відображаються сторінки страв, які користувач відкривав останніми.
        </p>
      </div>

      <div class="history__buttons">
        <button
            class="btn btn-secondary"
            type="button"
            :disabled="!canRestore"
            data-test="restore-history"
            @click="$emit('restore')"
        >
          Відновити попередній стан
        </button>

        <button
            class="btn btn-danger"
            type="button"
            :disabled="items.length === 0"
            data-test="clear-history"
            @click="$emit('clear')"
        >
          Очистити історію
        </button>
      </div>
    </div>

    <p v-if="items.length === 0" class="empty-message">
      Історія перегляду поки що порожня.
    </p>

    <div v-else class="history-list">
      <article
          v-for="item in items"
          :key="item.id"
          class="history-item"
      >
        <div>
          <h3>{{ item.name }}</h3>
          <p>
            {{ item.category }} · {{ item.price }} грн
          </p>
          <small>
            Переглянуто: {{ formatDate(item.viewedAt) }}
          </small>
        </div>

        <div class="history-item__actions">
          <RouterLink
              class="btn btn-primary"
              :to="{ name: 'dish-details', params: { id: item.id } }"
          >
            Відкрити
          </RouterLink>

          <RouterLink
              class="btn btn-secondary"
              :to="{ name: 'edit-dish', params: { id: item.id } }"
          >
            Редагувати
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HistoryList',

  props: {
    items: {
      type: Array,
      required: true
    },

    canRestore: {
      type: Boolean,
      default: false
    }
  },

  emits: ['clear', 'restore'],

  methods: {
    formatDate(value) {
      if (!value) {
        return 'невідомо'
      }

      return new Date(value).toLocaleString('uk-UA')
    }
  }
}
</script>