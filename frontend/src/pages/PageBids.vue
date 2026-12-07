<script>
import BidsBuy from '@/components/BidsTable/BidsBuy.vue'
import BidsHead from '@/components/BidsTable/BidsHead.vue'
import BidsMiddle from '@/components/BidsTable/BIdsMiddle.vue'
import BidsSell from '@/components/BidsTable/BidsSell.vue'

export default {
  components: {
    BidsBuy,
    BidsHead,
    BidsMiddle,
    BidsSell,
  },

  data() {
    return {
      sell: Array.from({ length: 7 }, () => ({
        price: '65 250.00',
        volume: '0.890',
        cost: '58 072',
      })),

      current: '100.000',

      buy: Array.from({ length: 7 }, () => ({
        price: '65 000.00',
        volume: '3.500',
        cost: '227 500',
      })),
    }
  },
}
</script>

<template>
  <div class="container pt-3">
    <h4 class="mb-3 text-light">Bids</h4>

    <div class="bg-body-tertiary p-2 rounded-3">
      <BidsHead />

      <BidsSell :sell-list="sell" />

      <BidsMiddle :current="current" />

      <BidsBuy :buy-list="buy" />
    </div>
  </div>
</template>

<style scoped>
:deep(.table-top),
:deep(.table-bottom) {
  overflow-y: auto;
  max-height: 120px;
}

:deep(.table-top::-webkit-scrollbar),
:deep(.table-bottom::-webkit-scrollbar) {
  width: 4px;
}

:deep(.table-top::-webkit-scrollbar-thumb),
:deep(.table-bottom::-webkit-scrollbar-thumb) {
  background: var(--bs-danger);
  border-radius: 2px;
}

:deep(td:first-child),
:deep(th:first-child) {
  width: 33%;
}

:deep(td:nth-child(2)),
:deep(th:nth-child(2)) {
  width: 33%;
}
</style>
