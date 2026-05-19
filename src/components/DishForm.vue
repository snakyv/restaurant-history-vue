<template>
  <form class="form" @submit.prevent="submitForm">
    <div class="form-group">
      <label for="name">Назва страви</label>
      <input
          id="name"
          v-model.trim="form.name"
          type="text"
          placeholder="Введіть назву страви"
      />
      <small v-if="errors.name" class="error">{{ errors.name }}</small>
    </div>

    <div class="form-group">
      <label for="category">Категорія</label>
      <select id="category" v-model="form.category">
        <option value="">Оберіть категорію</option>
        <option
            v-for="category in categories"
            :key="category"
            :value="category"
        >
          {{ category }}
        </option>
      </select>
      <small v-if="errors.category" class="error">{{ errors.category }}</small>
    </div>

    <div class="form-group">
      <label for="price">Ціна</label>
      <input
          id="price"
          v-model.number="form.price"
          type="number"
          min="1"
          placeholder="Введіть ціну"
      />
      <small v-if="errors.price" class="error">{{ errors.price }}</small>
    </div>

    <div class="form-group">
      <label for="description">Опис</label>
      <textarea
          id="description"
          v-model.trim="form.description"
          rows="4"
          placeholder="Введіть опис страви"
      ></textarea>
      <small v-if="errors.description" class="error">
        {{ errors.description }}
      </small>
    </div>

    <div class="form-actions">
      <button class="btn btn-primary" type="submit">
        Зберегти
      </button>

      <button
          class="btn btn-secondary"
          type="button"
          @click="$emit('cancel')"
      >
        Скасувати
      </button>
    </div>
  </form>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'DishForm',

  props: {
    dish: {
      type: Object,
      default: null
    }
  },

  emits: ['save', 'cancel'],

  data() {
    return {
      form: this.dish
          ? { ...this.dish }
          : {
            name: '',
            category: '',
            price: '',
            description: ''
          },
      errors: {}
    }
  },

  computed: {
    ...mapState('dishes', ['categories'])
  },

  watch: {
    dish: {
      immediate: true,
      handler(newDish) {
        if (newDish) {
          this.form = { ...newDish }
        }
      }
    }
  },

  methods: {
    validateForm() {
      this.errors = {}

      if (!this.form.name) {
        this.errors.name = 'Назва страви є обов’язковою.'
      }

      if (!this.form.category) {
        this.errors.category = 'Категорія є обов’язковою.'
      }

      if (!this.form.price || Number(this.form.price) <= 0) {
        this.errors.price = 'Ціна повинна бути більшою за нуль.'
      }

      if (!this.form.description) {
        this.errors.description = 'Опис страви є обов’язковим.'
      }

      return Object.keys(this.errors).length === 0
    },

    submitForm() {
      if (!this.validateForm()) {
        return
      }

      this.$emit('save', {
        ...this.form,
        price: Number(this.form.price)
      })
    }
  }
}
</script>