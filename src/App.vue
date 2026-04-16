<template>
  <router-view />
</template>

<script setup lang="ts">
import { inject, ref, provide, nextTick, watch } from 'vue'
import { OFFLINE_SERVICE_KEY, PLATFORM_FINGERPRINT, BROADCAST_SERVICE_KEY, UI_SETTING_OVERLAY_SCROLLBARS, AUTH_SERVICE_KEY, VOCABULARY_SERVICE_KEY, HTTP_SERVICE_KEY, STORAGE_SERVICE_KEY, PLATFORM_APP_MODE } from '@/services/keys'
import { AuthService } from '@/services/auth/AuthService'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
// import type { AudioService } from '@/services/audio/AudioService'
import { StorageService } from '@/services/storage/StorageService'
import { HttpService } from '@/services/http/HttpService'
import { OfflineService } from '@/services/offline/OfflineService'
import { BroadcasterService } from '@/services/broadcaster/BroadcasterService'
import { useGlobalStore } from '@/stores/global-store'
import { useAudioStore } from '@/stores/audio_store'
import { storeToRefs } from 'pinia'
import { useRouter, RouteLocationNormalized } from 'vue-router'
import { MAX_HISTORY_SAVED } from '@/applicationSettings'
import { Notify, useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
// import { offlineAvailable } from './boot/init'
import { Nullable, OverlayScrollbarOptions } from './types'

const authService = inject<AuthService>(AUTH_SERVICE_KEY)
const httpService = inject<HttpService>(HTTP_SERVICE_KEY)
const storageService = inject<StorageService>(STORAGE_SERVICE_KEY)
const broadcasterService = inject<BroadcasterService>(BROADCAST_SERVICE_KEY)
const appMode = inject<boolean>(PLATFORM_APP_MODE)
const platformFingerprint = inject<string>(PLATFORM_FINGERPRINT)
const offlineService = inject<Nullable<OfflineService>>(OFFLINE_SERVICE_KEY, null)
const audioStore = useAudioStore()

if (!authService) {
  throw new Error('Service [AuthService] is missing')
}
if (!httpService) {
  throw new Error('Service [HttpService] is missing')
}
if (!storageService) {
  throw new Error('Service [StorageService] is missing')
}
if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}
if (broadcasterService === undefined) {
  throw new Error('broadcasterService injected var is missing')
}
if (!platformFingerprint) {
  throw new Error('platformFingerprint is missing')
}

const vocabularyServicePromise = new Promise<VocabularyService>((resolve, reject) => {
  nextTick(() => {
    import(/* webpackPrefetch: true */'@/services/vocabulary/VocabularyService').then((VocabularyServiceImp) => {
      if (httpService) {
        const newVocabServ = new VocabularyServiceImp.VocabularyService(httpService, broadcasterService, offlineService)
        resolve(newVocabServ)
      } else {
        reject(new Error('httpService not found'))
      }
    })
  })
})
provide(VOCABULARY_SERVICE_KEY, vocabularyServicePromise)
audioStore.setVocabularyService(vocabularyServicePromise)

const router = useRouter()
let navCount = 0
const globalStore = useGlobalStore()

const $q = useQuasar()
const $i18n = useI18n()
const { locale } = useI18n({ useScope: 'global' })
const { appState, userInfo, userSettings } = storeToRefs(globalStore)
// const onlineNotif: ReturnType<typeof Notify.create> | null = null
let appModeChangeNotif: Nullable<ReturnType<typeof Notify.create>> = null
let networkNotif: Nullable<ReturnType<typeof Notify.create>> = null

const overlayScrollbarOptions = ref<OverlayScrollbarOptions>({
  scrollbars: { theme: 'os-theme-dark', autoHide: 'never' } // default dark mode is false
})
provide(UI_SETTING_OVERLAY_SCROLLBARS, overlayScrollbarOptions)

watch(() => $q.dark.isActive, () => {
  if (overlayScrollbarOptions.value) {
    if (overlayScrollbarOptions.value.scrollbars) overlayScrollbarOptions.value.scrollbars.theme = $q.dark.isActive ? 'os-theme-light' : 'os-theme-dark'
  }
}, { immediate: true })

// TODO throw an exception if no local storage, catch and redirect to dictionary page if initial nav is home route

window.addEventListener('resize', () => {
  if (appMode && window.innerWidth > $q.screen.sizes.sm && appModeChangeNotif === null) {
    appModeChangeNotif = $q.notify({
      timeout: 0,
      type: 'negative',
      position: 'top',
      message: $i18n.t('Application.notifications.screen_change.to_large_screen'),
      actions: [
        {
          label: $i18n.t('Application.actions.refresh_page'),
          color: 'white',
          handler: () => {
            window.location.reload()
          }
        }
      ]
    })
  } else if (!appMode && window.innerWidth < $q.screen.sizes.sm && appModeChangeNotif === null) {
    appModeChangeNotif = $q.notify({
      timeout: 0,
      type: 'negative',
      position: 'top',
      message: $i18n.t('Application.notifications.screen_change.to_small_screen'),
      actions: [
        {
          label: $i18n.t('Application.actions.refresh_page'),
          color: 'white',
          handler: () => {
            window.location.reload()
          }
        }
      ]
    })
  } else if (appModeChangeNotif && ((appMode && window.innerWidth < $q.screen.sizes.sm) || (!appMode && window.innerWidth >= $q.screen.sizes.sm))) {
    appModeChangeNotif()
    appModeChangeNotif = null
  }
})

/*
 * This is only for necessary app logic that must execute before the first component page renders
*/
function initApp (): void {
  if (!authService || !httpService) {
    throw new Error('Services missing')
  }

  globalStore.loadGlobalStoreFromLocalStorage().then(() => {
    locale.value = userSettings.value.appLang
    if (overlayScrollbarOptions.value) {
      if (overlayScrollbarOptions.value.scrollbars) overlayScrollbarOptions.value.scrollbars.theme = $q.dark.isActive ? 'os-theme-light' : 'os-theme-dark'
    }
    refreshApp().then(() => {
      if (appState.value.userIsAuthed) {
        offlineService?.checkDBVersion().then((userWillUpdate) => {
          console.log('db version checked')
          if (!userWillUpdate) offlineService?.resumeQueueProcessing()
        })
      }
    })
  })

  // Is this really needed?
  router.beforeEach((to /*, from */) => {
    if (to.meta.route_requirement) {
      // console.log('before each')
      // console.log(to.meta.route_requirement)
      appState.value.routeRequirement = to.meta.route_requirement
    }
    // TODO if last page was sign in, then dont refresh
    if (navCount >= 2) {
      // refreshApp()
    }
  })

  router.afterEach((to: RouteLocationNormalized /*, from: RouteLocationNormalized */) => {
    // theres always an initial navigation from "/"
    // console.log(`to: ${to.name?.toString()}`)
    // console.log(`from: ${from.name?.toString()}`)
    if (navCount < 2) navCount++
    if (navCount > 1) {
      appState.value.firstPage = false
    }
    const toName = to.name?.toString()
    if (toName) appState.value.history.unshift(toName)
    if (appState.value.history.length > MAX_HISTORY_SAVED) {
      appState.value.history = appState.value.history.slice(0, MAX_HISTORY_SAVED)
    }
    appState.value.currentRoute = router.currentRoute.value
  })

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      refreshApp()
    }
  })
  appState.value.appInited = true
}

function checkClientId (): Promise<boolean> {
  return new Promise<boolean>((resolve, reject) => {
    const { clientID } = storeToRefs(useGlobalStore())
    if (clientID.value) resolve(true)
    else {
      if (!authService) return reject(new Error('AuthService not available'))
      if (!platformFingerprint) return reject(new Error('Platform fingerprint missing'))
      authService.requestClientID(platformFingerprint).then((newClientID) => {
        clientID.value = newClientID
        resolve(true)
      }).catch(err => reject(err))
    }
  })
}

/* function syncVocabIfNeeded (syncStatus: Nullable<OfflineSyncStatus> = null) {
  const { offlineState } = storeToRefs(useGlobalStore())
  if (!platformCordova || !offlineService || !offlineState.value.offlineMode) return

  const vocabServerStatus: Promise<boolean> = Promise.resolve(Boolean(syncStatus !== null && syncStatus.vocabulary === 'unsynced'))
  const vocabLocalStatus: Promise<boolean> = new Promise<boolean>((resolve, reject) => {
    if (!offlineState.value.offlineServices.vocabulary.enabled) resolve(false)
    if (!offlineService) {
      reject(new Error('offlineService not available!'))
    } else {
      return offlineService.hasLocalUnsyncedVocab()
    }
  })

  Promise.any([vocabServerStatus, vocabLocalStatus]).then((needToSync: boolean) => {
    if (!needToSync) return
    console.log('need to sync!!')
    if (!offlineService) throw Error('offlineService not available')
    offlineService.syncVocabulary().then(() => {
      $q.notify({
        timeout: TOAST_TIMEOUT,
        message: $i18n.t('vocabulary.syncing.success'),
        type: 'positive'
      })
    }).catch((err: unknown) => {
      console.log('sync error')
      console.log(err)
    })
  })
} */

function refreshApp (): Promise<boolean> {
  // checkNetworkConnection()

  if (!authService || !httpService) {
    throw new Error('Services missing')
  }

  return new Promise<boolean>((resolve) => {
    checkClientId().then(() => {
    // refresh session
      if (!appState.value.doNotSessionRefresh && globalStore.hasLocalOrInternetConnection && !globalStore.appState.isRefreshing) {
        authService.refreshUserSession().then(() => {
          if (userInfo.value && appState.value.userIsAuthed) {
            vocabularyServicePromise.then(vocabService => {
              /* vocabService.hasLocalUnsycedVocabulary().then((val) => {
                if (val) vocabService.syncVocab()
              }) */
            })
          }
        }).catch(() => {
          if (userInfo.value && !appState.value.userIsAuthed) {
            appState.value.showSigninDialog = true
          }
        }).finally(() => {
          resolve(true)
          globalStore.sessionRefreshed.next(true)
        })
      }
      resolve(true)
    }).finally(() => resolve(true))
  })

/*   if (!globalStore.appState.isRefreshing) {
    authService.refreshUserSession().then(() => {
      // syncVocabIfNeeded(syncStatus)
    })
  } */
}

initApp()

/* function checkNetworkConnection () {
  console.log('checkNetworkConnection')
  if (!authService || !httpService) {
    throw new Error('Services missing')
  }
  const connectionRestored = !appState.value.network && window.navigator.onLine
  appState.value.network = window.navigator.onLine
  if (offlineState.value.offlineMode) return // if offline mode, no need to issue network notifications
  if (connectionRestored && onlineNotif !== null) {
    onlineNotif = $q.notify({
      message: $i18n.t('network.restored'),
      icon: 'wifi',
      color: 'positive'
    })
  }
} */

function onOffline () {
  // checkNetworkConnection()
  appState.value.network = false
  if (!networkNotif) {
    networkNotif = Notify.create({
      timeout: 0,
      message: $i18n.t('HttpService.notifications.errors.network'),
      type: 'negative'
    })
  }
}

function onOnline () {
  appState.value.network = true
  if (networkNotif) {
    networkNotif()
    networkNotif = null
  }
  offlineService?.resumeQueueProcessing()
  if (!authService) {
    throw new Error('Service is missing')
  }
/*   const connectionRestored = !appState.value.network && window.navigator.onLine
  checkNetworkConnection()
  if (offlineState.value.offlineMode && connectionRestored) {
    settingsService.pushLocalUserSettingsToServer().then(() => {
      refreshApp()
    })
  } else {
    refreshApp()
  } */
}

document.addEventListener('offline', () => {
  if (!$q.platform.is.cordova) return
  onOffline()
})

document.addEventListener('online', () => {
  if (!$q.platform.is.cordova) return
  onOnline()
})

addEventListener('offline', () => {
  onOffline()
})

addEventListener('online', () => {
  onOnline()
})
</script>
