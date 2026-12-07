<script>
export default {
  props: ['current'],
}
</script>

<template>
  <div class="table-middle">
    <table class="table table-borderless table-sm mb-0">
      <tbody>
        <tr>
          <td colspan="3" class="py-1 bg-transparent fw-bold fs-6 text-warning">
            65 100.00
            <span class="fs-7 text-white-50">↑ {{ current }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
