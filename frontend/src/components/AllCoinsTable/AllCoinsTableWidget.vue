<script>
import AllCoinsTableBody from './AllCoinsTableBody.vue'
import AllCoinsTableTHead from './AllCoinsTableTHead.vue'

export default {
  components: {
    AllCoinsTableTHead,
    AllCoinsTableBody,
  },

  data() {
    return {
      headers: [
        {
          text: 'coin',
          classes: 'ps-3',
          width: '10%',
        },
        {
          text: 'FullCoinName',
          classes: '',
          width: '35%',
        },
        {
          text: 'DEPOSIT/WITHDRAW',
          classes: 'text-end pe-3',
          width: '55%',
        },
      ],

      pairs: [
        {
          id: 1,
          coin: '₿',
          caption: 'BITCOIN',
        },
        {
          id: 2,
          coin: 'Ξ',
          caption: 'ETHEREUM',
        },
        {
          id: 3,
          coin: 'S',
          caption: 'SOLANA',
        },
      ],
    }
  },
}
</script>

<template>
  <table class="table table-dark table-striped table-hover table-sm align-middle mb-0 w-100">
    <AllCoinsTableTHead :list="headers" />

    <AllCoinsTableBody :pairs="pairs" />
  </table>
</template>
