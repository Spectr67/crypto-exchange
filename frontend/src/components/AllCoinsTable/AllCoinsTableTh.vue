<script>
export default {
  props: ['text', 'classes', 'width'],
}
</script>

<template>
  <th :class="classes" :style="{ width: width }">
    {{ text }}
  </th>
</template>
