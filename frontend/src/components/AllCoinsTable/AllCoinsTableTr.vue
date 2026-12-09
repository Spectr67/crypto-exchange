<script>
import AllCoinsTableTh from './AllCoinsTableTh.vue'

export default {
  components: { AllCoinsTableTh },

  props: ['list'],
}
</script>

<template>
  <tr class="border-bottom border-secondary">
    <AllCoinsTableTh
      v-for="item in list"
      :key="item.text"
      :text="item.text"
      :classes="item.classes"
      :width="item.width"
    />
  </tr>
</template>
