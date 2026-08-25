<script setup>
import { useCounterStore } from '@/stores/counter'
import counter from '@/components/counter.vue'
const storeCounter = useCounterStore()

</script>



<template> 
<div class="home"> 
  <counter/>
<div class="button">
  <button @click="storeCounter.increaseCount"> +</button> 
  <button @click="storeCounter.decreaseCount"> - </button>
</div> 
<hr>
<div> 
 <h2> The counter is :{{ storeCounter.oddOrEven }}</h2>
</div> 
<hr>
<h3> Edit counter: </h3>
<input type="number" v-model="storeCounter.count">
</div>
</template>

<style>
/* الكارت الرئيسي */
.home, .about {
  background: #ffffff;
  max-width: 400px;
  margin: 0 auto;
  padding: 30px;
  border-radius: 24px;
  border: 2px solid #ffd6e0;
  box-shadow: 0 10px 25px rgba(255, 182, 193, 0.3);
  text-align: center;
}

/* رقم العداد الكبير */
.count {
  font-size: 3.5rem;
  font-weight: 800;
  color: #ff85a1;
  text-shadow: 2px 2px 4px rgba(255, 133, 161, 0.2);
  margin: 15px 0;
  transition: transform 0.2s ease;
}

.count:hover {
  transform: scale(1.1);
}

/* الأزرار + و - */
.button button, .about button {
  background: linear-gradient(135deg, #ffb6c1, #ffa6c1);
  color: white;
  border: none;
  font-size: 1.5rem;
  font-weight: bold;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin: 0 10px;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(255, 182, 193, 0.5);
  transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.button button:hover, .about button:hover {
  background: linear-gradient(135deg, #ff85a1, #ff94b8);
  transform: scale(1.15) rotate(5deg);
  box-shadow: 0 6px 15px rgba(255, 133, 161, 0.6);
}

.button button:active, .about button:active {
  transform: scale(0.95);
}

/* الإدخال Input و الفواصل hr */
input[type="number"] {
  border: 2px solid #ffcad4;
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 1rem;
  outline: none;
  text-align: center;
  color: #d88099;
  background-color: #fff0f5;
  transition: border-color 0.3s, box-shadow 0.3s;
}

input[type="number"]:focus {
  border-color: #ff85a1;
  box-shadow: 0 0 8px rgba(255, 133, 161, 0.4);
}

hr {
  border: none;
  height: 2px;
  background: linear-gradient(to right, transparent, #ffcad4, transparent);
  margin: 20px 0;
}
 
 h2, h3 {
  color: lightslategrey;
 }
</style>
