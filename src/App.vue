<template>
  <div class="app">
    <header class="header">
      <div class="header__content">
        <RouterLink to="/" class="logo">
          Restaurant Menu
        </RouterLink>

        <nav class="nav">
          <RouterLink to="/">Меню</RouterLink>
          <RouterLink to="/admin">Адмінпанель</RouterLink>
          <RouterLink to="/history">
            Історія перегляду
            <span v-if="historyCount > 0" class="badge">
              {{ historyCount }}
            </span>
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'App',

  computed: {
    ...mapState('history', ['items']),

    historyCount() {
      return this.items.length
    }
  }
}
</script>