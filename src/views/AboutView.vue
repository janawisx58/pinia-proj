<template>
  <div class="about">
    <h1>About</h1>
    <button @click="storeCounter.increaseCount">{{ storeCounter.count }}</button>
  </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter'

const storeCounter = useCounterStore()

</script>
<style>
.about h1 {
  color:#ff85a1;
font-weight: 600;
}
</style>
