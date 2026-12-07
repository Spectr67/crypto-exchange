<script>
export default {
  props: ['buyList'],
}
</script>

<template>
  <div class="table-bottom">
    <table class="table table-borderless table-sm mb-0 table-hover">
      <tbody>
        <tr v-for="(buy, index) in buyList" :key="index">
          <td class="py-0 bg-transparent text-success">
            <small>{{ buy.price }}</small>
          </td>

          <td class="py-0 bg-transparent text-end">
            <small>{{ buy.volume }}</small>
          </td>

          <td class="py-0 bg-transparent text-end">
            <small>{{ buy.cost }}</small>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
