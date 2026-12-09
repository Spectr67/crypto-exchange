<script>
import AllCoinsTableBodyTr from './AllCoinsTableBodyTr.vue'

export default {
  components: { AllCoinsTableBodyTr },

  props: ['pairs'],
}
</script>

<template>
  <tbody>
    <AllCoinsTableBodyTr v-for="item in pairs" :key="item.id" :item="item" />
  </tbody>
</template>
