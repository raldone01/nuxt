<script setup lang="ts">
const result = await useFetch('/api/cookie-test', {
  method: 'POST',
})
</script>

<template>
  <div>
    <h1>Cookie Test</h1>
    <div>
      Counter:
      <div id="counter-value">
        {{ result.data?.value?.count }}
      </div>
      <button @click="result.refresh()">
        Increment Counter
      </button>
    </div>
  </div>
</template>
