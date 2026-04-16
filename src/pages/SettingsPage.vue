<template>
  <q-page padding :class="{'justify-center':showSignIn, 'items-center':showSignIn, 'row':showSignIn}">
    <signin-component v-if="showSignIn"></signin-component>
    <Suspense v-else timeout="200">
      <!-- component with nested async dependencies -->
      <appearance-settings-component v-if="page == 'appearance'"></appearance-settings-component>
      <offline-settings-component v-else-if="page == 'offlineMode'"></offline-settings-component>
      <search-settings-component v-else-if="page == 'searchBar'"></search-settings-component>
      <notifications-settings-component v-else-if="page == 'notifications'"></notifications-settings-component>
      <progress-settings-component v-else-if="page == 'progress'"></progress-settings-component>

      <!-- loading state via #fallback slot -->
      <template #fallback>
        <generic-card-skel></generic-card-skel>
      </template>
    </Suspense>

  </q-page>
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref, watch } from 'vue'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
// import GenericError from '@/components/errors/GenericError.vue'
import GenericCardSkel from '@/components/loaders/GenericCardSkel.vue'
import SigninComponent from '@/components/auth/SigninComponent.vue'
import { SettingsPages } from '@/types'

export interface SettingsProps {
  page: SettingsPages;
}
withDefaults(defineProps<SettingsProps>(), {
  page: 'appearance'
})

const globalStore = useGlobalStore()
const { appState } = storeToRefs(globalStore)
const showSignIn = ref(false)
showSignIn.value = globalStore.isFirstTimeUser || (appState.value.initAuthCheckFinished && !appState.value.userIsAuthed)

const fistPageWatcher = watch(() => appState.value.firstPage, () => {
  if (!appState.value.firstPage && !appState.value.userIsAuthed) {
    showSignIn.value = true
    fistPageWatcher()
  }
}, { immediate: true })

const initAuthCheckFinishedWatcher = watch(() => appState.value.initAuthCheckFinished, () => {
  if (appState.value.userIsAuthed) {
    showSignIn.value = false
    initAuthCheckFinishedWatcher()
  }
})

const userIsAuthedWatcher = watch(() => appState.value.userIsAuthed, () => {
  if (appState.value.userIsAuthed) {
    showSignIn.value = false
    userIsAuthedWatcher()
  }
})

/*
const showSignIn = computed(() => {
  if (globalStore.isFirstTimeUser) return true
  else if (appState.value.initAuthCheckFinished && !appState.value.userIsAuthed) return true
  else return false // appState.value.firstPage
})
*/

const AppearanceSettingsComponent = defineAsyncComponent(() => import('@/components/settings/AppearanceSettings.vue'))
const OfflineSettingsComponent = defineAsyncComponent(() => import('@/components/settings/OfflineModeSettings.vue'))
const SearchSettingsComponent = defineAsyncComponent(() => import('@/components/settings/SearchBarSettings.vue'))
const NotificationsSettingsComponent = defineAsyncComponent(() => import('@/components/settings/NotificationSettings.vue'))
const ProgressSettingsComponent = defineAsyncComponent(() => import('@/components/settings/ProgressSettings.vue'))

/*
const AppearanceSettingsComponent = defineAsyncComponent({
  // the loader function
  loader: () => import('@/components/settings/AppearanceSettings.vue'),

  // A component to use while the async component is loading
  loadingComponent: GenericCardSkel,
  // Delay before showing the loading component. Default: 200ms.
  delay: 200,

  // A component to use if the load fails
  errorComponent: GenericError,
  // The error component will be displayed if a timeout is
  // provided and exceeded. Default: Infinity.
  timeout: 3000
})

const OfflineSettingsComponent = defineAsyncComponent({
  // the loader function
  loader: () => import('@/components/settings/OfflineModeSettings.vue'),

  // A component to use while the async component is loading
  loadingComponent: GenericCardSkel,
  // Delay before showing the loading component. Default: 200ms.
  delay: 200,

  // A component to use if the load fails
  errorComponent: GenericError,
  // The error component will be displayed if a timeout is
  // provided and exceeded. Default: Infinity.
  timeout: 3000
})

const SearchSettingsComponent = defineAsyncComponent({
  // the loader function
  loader: () => import('@/components/settings/SearchBarSettings.vue'),

  // A component to use while the async component is loading
  loadingComponent: GenericCardSkel,
  // Delay before showing the loading component. Default: 200ms.
  delay: 200,

  // A component to use if the load fails
  errorComponent: GenericError,
  // The error component will be displayed if a timeout is
  // provided and exceeded. Default: Infinity.
  timeout: 3000
})

const NotificationsSettingsComponent = defineAsyncComponent({
  // the loader function
  loader: () => import('@/components/settings/NotificationSettings.vue'),

  // A component to use while the async component is loading
  loadingComponent: GenericCardSkel,
  // Delay before showing the loading component. Default: 200ms.
  delay: 200,

  // A component to use if the load fails
  errorComponent: GenericError,
  // The error component will be displayed if a timeout is
  // provided and exceeded. Default: Infinity.
  timeout: 3000
})

const ProgressSettingsComponent = defineAsyncComponent({
  // the loader function
  loader: () => import('@/components/settings/ProgressSettings.vue'),

  // A component to use while the async component is loading
  loadingComponent: GenericCardSkel,
  // Delay before showing the loading component. Default: 200ms.
  delay: 200,

  // A component to use if the load fails
  errorComponent: GenericError,
  // The error component will be displayed if a timeout is
  // provided and exceeded. Default: Infinity.
  timeout: 3000
})
*/
</script>
