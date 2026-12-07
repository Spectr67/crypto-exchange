<script>
export default {
  props: ['sellList'],
}
</script>

<template>
  <div class="table-top">
    <table class="table table-borderless table-sm mb-0 table-hover">
      <tbody>
        <tr v-for="(sell, index) in sellList" :key="index">
          <td class="py-0 bg-transparent text-danger">
            <small>{{ sell.price }}</small>
          </td>

          <td class="py-0 bg-transparent text-end">
            <small>{{ sell.volume }}</small>
          </td>

          <td class="py-0 bg-transparent text-end">
            <small>{{ sell.cost }}</small>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
