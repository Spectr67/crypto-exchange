<script>
import AllCoinsTableWidget from '@/components/AllCoinsTable/AllCoinsTableWidget.vue'

export default {
  components: { AllCoinsTableWidget },
}
</script>

<template>
  <main>
    <div class="container pt-3">
      <h4 class="mb-3 text-light">All Coins</h4>

      <div
        class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-3"
      >
        <span
          class="badge bg-body-tertiary text-secondary border border-secondary align-self-start align-self-sm-auto"
        >
          All Coins: 3
        </span>
      </div>

      <div class="border border-secondary rounded bg-body-tertiary">
        <AllCoinsTableWidget />
      </div>
    </div>
  </main>
</template>
