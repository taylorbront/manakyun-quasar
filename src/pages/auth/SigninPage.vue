<template>
  <div class="fit column items-center justify-center" :class="{'q-dark':$q.dark.isActive}">
    <signin-component></signin-component>
  </div>
</template>

<script setup lang="ts">
import SigninComponent from '@/components/auth/SigninComponent.vue'
// import { useRouter } from 'vue-router'
// import { useGlobalStore } from '@/stores/global-store'
// import { storeToRefs } from 'pinia'
// import { rxref2, minDelayPiped } from '@/helpers/helpers'
// import { take } from 'rxjs'
import { useQuasar } from 'quasar'

// const router = useRouter()
// const globalStore = useGlobalStore()
// const { appState } = storeToRefs(globalStore)
const $q = useQuasar()

/*
const initAuthCheckFinishedWatcher = watch(() => appState.value.initAuthCheckFinished, () => {
  if (appState.value.userIsAuthed) {
    onSignIn()
    initAuthCheckFinishedWatcher()
  }
}, { immediate: true })
*/

/*
const userIsAuthedWatcher = watch(() => appState.value.userIsAuthed, () => {
  if (appState.value.userIsAuthed) {
    onSignIn()
    userIsAuthedWatcher()
  }
}, { immediate: true })
*/

/*
// this works
const authCheckSub = rxref2(() => appState.value.userIsAuthed).pipe(minDelayPiped(600), take(1)).subscribe({
  complete: () => {
    onSignIn()
    authCheckSub.unsubscribe()
  }
})
*/

</script>
