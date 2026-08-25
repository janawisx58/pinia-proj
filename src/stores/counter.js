import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {

  /* state */
  const count = ref(0)   
  
  
/*action */
  function increaseCount(){
  count.value++
} 

function decreaseCount(){
  count.value--
}  

/* getters*/ 
const oddOrEven = computed(() => {
if (count.value % 2 === 0) return 'even'
return 'odd' 
})



  return {
    //state
    count, 

    //action
    increaseCount,
    decreaseCount,

    //getter
    oddOrEven
  }
})
