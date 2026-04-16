<template>
  <q-card square id="search-card-comp">
    <p class="q-my-sm q-ml-sm">Search Kanji by radicals:</p>
    <div class="grid-container">
      <div class="grid-item"><q-btn label="手" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="扌" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="肉" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="灬" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="火" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="心" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="忄" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="⺗" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="⻌" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="艹" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="宀" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="貝" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="彳" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="女" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="車" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="目" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="金" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="雨" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="犬" flat square size="1em"/></div>
      <div class="grid-item"><q-btn label="王" flat square size="1em"/></div>
    </div>
    <div class="row justify-center items-center">
      <q-btn class="q-my-sm text-red" flat square dense label="Close" @click="closeSearch"/>
    </div>
  </q-card>
</template>

<script setup lang="ts">
import { useGlobalStore } from '@/stores/global-store'
// import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
// import { useQuasar } from 'quasar'

/* const $q = useQuasar()
const $i18n = useI18n() */
const globalStore = useGlobalStore()
const { appState } = storeToRefs(globalStore)

/* type EmitTypes = {
  (event: 'onCloseSearch'): void,
}
const emit = defineEmits<EmitTypes>() */

function closeSearch () {
  appState.value.searchMode = false
}
</script>

<style scoped>
.grid-container {
  display: grid;
  grid-template-columns: auto auto auto auto auto;
}
.grid-item {
  text-align: center;
  font-size: 1.7em;
}
</style>
