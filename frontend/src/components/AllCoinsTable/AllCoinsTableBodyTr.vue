<script>
export default {
  props: ['item'],
}
</script>

<template>
  <tr class="border-bottom border-secondary">
    <td class="ps-2 ps-sm-3">
      <span
        class="badge rounded-circle bg-info text-dark p-2 d-inline-flex align-items-center justify-content-center"
      >
        {{ item.coin }}
      </span>
    </td>

    <td class="fw-bold">
      {{ item.caption }}
    </td>

    <td class="text-end pe-2 pe-sm-3">
      <button class="btn btn-success btn-sm fw-bold" type="button">Deposit</button>

      <button class="btn btn-danger btn-sm fw-bold ms-1" type="button">Withdraw</button>
    </td>
  </tr>
</template>
