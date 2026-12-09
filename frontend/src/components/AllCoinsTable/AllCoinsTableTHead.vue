<script>
import AllCoinsTableTr from './AllCoinsTableTr.vue'

export default {
  components: { AllCoinsTableTr },

  props: ['list'],
}
</script>

<template>
  <thead>
    <AllCoinsTableTr :list="list" />
  </thead>
</template>
