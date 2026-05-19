<template>
  <section class="page">
    <HistoryList
        :items="historyItems"
        :can-restore="canRestore"
        @clear="clearHistory"
        @restore="restoreHistory"
    />
  </section>
</template>

<script>
import { mapGetters } from 'vuex'
import HistoryList from '../components/HistoryList.vue'

export default {
  name: 'HistoryView',

  components: {
    HistoryList
  },

  computed: {
    ...mapGetters('history', ['historyItems', 'canRestore'])
  },

  methods: {
    clearHistory() {
      this.$store.commit('history/CLEAR_HISTORY')
    },

    restoreHistory() {
      this.$store.commit('history/RESTORE_PREVIOUS_HISTORY')
    }
  }
}
</script>