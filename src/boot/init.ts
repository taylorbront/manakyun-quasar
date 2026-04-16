import { boot } from 'quasar/wrappers'
import { Screen, Platform } from 'quasar'
import { OFFLINE_SERVICE_KEY, DICTIONARY_SERVICE_KEY, FILE_SERVICE_KEY, BROADCAST_SERVICE_KEY, HTTP_SERVICE_KEY, AUTH_SERVICE_KEY, STORAGE_SERVICE_KEY, PLATFORM_APP_MODE, PLATFORM_FINGERPRINT } from '@/services/keys'
import { HttpService } from '@/services/http/HttpService'
import { AuthService } from '@/services/auth/AuthService'
import { BroadcasterService } from '@/services/broadcaster/BroadcasterService'
// import { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { StorageService } from '@/services/storage/StorageService'
import { FileService } from '@/services/filesys/FileService'
import { DictionaryService } from '@/services/dictionary/DictionaryService'
// import { AudioService } from '@/services/audio/AudioService'
import { useGlobalStore } from '@/stores/global-store'
import pickBy from 'lodash/pickBy'
// import Echo from 'laravel-echo'
// import Pusher from 'pusher-js'

const appMode = Screen.xs

window.mkBaseURL = process.env.API
window.mkCache = process.env.BROWSER_CACHE_NAME
window.audioCtx = new window.AudioContext()
// window.Pusher = Pusher

const storageService = new StorageService()
const httpService = new HttpService(storageService)

// Every service here will affect download time. Only include mission critical services. For other services, call asynchronously in App.vue
export default boot(async ({ app }) => {
  const broadcasterService = new BroadcasterService()
  // const settingsService = new SettingsService(httpService, storageService)
  const authService = new AuthService(httpService, storageService)
  // const vocabularyService = new VocabularyService(httpService)
  const fileService = new FileService()
  const dictionaryService = new DictionaryService()
  // const audioService = new AudioService()
  const globalStore = useGlobalStore()
  globalStore.setStorageService(storageService)
  // globalStore.setHttpService(httpService)
  app.provide(HTTP_SERVICE_KEY, httpService)
  app.provide(AUTH_SERVICE_KEY, authService)
  app.provide(BROADCAST_SERVICE_KEY, broadcasterService)
  // app.provide(VOCABULARY_SERVICE_KEY, vocabularyService)
  app.provide(STORAGE_SERVICE_KEY, storageService)
  app.provide(FILE_SERVICE_KEY, fileService)
  // app.provide(AUDIO_SERVICE_KEY, audioService)
  app.provide(PLATFORM_APP_MODE, appMode)
  app.provide(DICTIONARY_SERVICE_KEY, dictionaryService)
  const platformVars = pickBy(Platform.is, (value) => {
    return value !== false
  })
  app.provide(PLATFORM_FINGERPRINT, JSON.stringify(platformVars))

  if (Platform.is.nativeMobile || Platform.is.electron || process.env.MOBILE_MODE) {
    const offlineServiceImport = await import('@/services/offline/OfflineService')
    const offlineService = new offlineServiceImport.OfflineService(httpService, storageService)
    app.provide(OFFLINE_SERVICE_KEY, offlineService)
  }
})

export { httpService }
